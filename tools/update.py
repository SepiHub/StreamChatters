"""Update data/chat.sqlite with new VRChat streams. Python 3.9+, no packages needed.

  python tools/update.py                 add every new stream from the last 30 days
  python tools/update.py --days 7        look back 3, 7, 14, 30, 90 or 180 days
  python tools/update.py --since 2025-08 add everything back to a month (takes hours; safe to stop and restart)
  python tools/update.py --recount       recount the saved chat logs, e.g. after editing bots.txt
  python tools/update.py --candidates    list accounts that look like bots but aren't in bots.txt

Run it at least once every 30 days so no streams are missed.
"""
import argparse, collections, datetime as dt, gzip, json, pathlib, re, sqlite3, sys, time, urllib.error, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
DB, CACHE, BOTFILE = ROOT / 'data/chat.sqlite', ROOT / 'cache', ROOT / 'tools/bots.txt'
CHANNELS = ROOT / 'data/channels'   # one file per channel: who chatted most in each stream
MIN_TOP = 5                         # messages in one stream before a name is kept; enough for a right top 10 over any dates
GAME = '36436/VRChat'                 # SullyGnome's id for the category
MIN_VIEWERS, MIN_HOURS, MIN_STREAM = 100, 10, 60   # channel average, channel hours, stream minutes
ARCHIVES = ('logs.twitchmetrics.xyz', 'logs.cyex.app', 'logs.spanix.team')
SCHEMA = """
CREATE TABLE IF NOT EXISTS meta(key TEXT PRIMARY KEY, value TEXT);
CREATE TABLE IF NOT EXISTS channels(login TEXT PRIMARY KEY, name TEXT, sully_id INTEGER, language TEXT, followers INTEGER);
CREATE TABLE IF NOT EXISTS streams(id INTEGER PRIMARY KEY, login TEXT, start TEXT, minutes INTEGER, avg_viewers INTEGER,
  peak_viewers INTEGER, other_game INTEGER, messages INTEGER, human INTEGER, bot INTEGER, streamer INTEGER, shared INTEGER,
  chatters INTEGER, chatters_hour REAL, top10 INTEGER, once INTEGER, subs INTEGER, repeated INTEGER, commands INTEGER, bots TEXT, gap_hours INTEGER);
"""
# Added later, so older databases get them too: people per minute, what they wrote, and subs, bits, raids and timeouts
EXTRA = dict(chatters_min='REAL', busiest_min='INTEGER', quiet_min='INTEGER', stayed='INTEGER', first_time='INTEGER', vips='INTEGER', mods='INTEGER',
             replies='INTEGER', emote_only='INTEGER', chars='INTEGER', bits='INTEGER', new_subs='INTEGER', gifts='INTEGER', raids='INTEGER',
             raiders='INTEGER', timeouts='INTEGER', raid_out='INTEGER')
LINE = re.compile(r'^@(\S+) :([^! ]+)!\S+ PRIVMSG #\S+ :(.*)$')


def get(url, timeout=90):
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0', 'Accept-Encoding': 'gzip'})
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=timeout) as r:
                body = r.read()
                return gzip.decompress(body) if r.headers.get('Content-Encoding') == 'gzip' else body
        except urllib.error.HTTPError as e:
            if e.code not in (429, 500, 502, 503, 504) or attempt == 2:
                raise
        except (urllib.error.URLError, TimeoutError, ConnectionError):
            if attempt == 2:
                raise
        time.sleep(5 * (attempt + 1))


def sully(path):
    data = json.loads(get('https://sullygnome.com/api/tables/' + path))
    time.sleep(1)
    return data['data']


def bot_names():
    return {l.split('#')[0].strip().lower() for l in BOTFILE.read_text(encoding='utf8').splitlines()} - {''}


def messages(path, full=False):
    """Chat messages in one saved log: (time in ms, login, text, badges, mirrored from another channel[, all tags])."""
    with gzip.open(path, 'rt', encoding='utf8', errors='replace') as f:
        for line in f:
            m = LINE.match(line.rstrip('\r\n'))
            if not m:
                continue
            tags = dict(p.partition('=')[::2] for p in m[1].split(';'))
            source = tags.get('source-room-id')
            yield (int(tags['tmi-sent-ts']), m[2].lower(), m[3].strip(), tags.get('badges', '') + ',' + tags.get('source-badges', ''),
                   bool(source and source != tags.get('room-id'))) + ((tags,) if full else ())


def notices(path):
    """Subs, gifts, raids and timeouts in one saved log, without those mirrored from another channel."""
    n = collections.Counter()
    with gzip.open(path, 'rt', encoding='utf8', errors='replace') as f:
        for line in f:
            head, _, rest = line.partition(' ')
            kind = rest.split(' ', 2)[1:2]
            if kind == ['CLEARCHAT']:
                n['timeouts'] += 'target-user-id=' in head
            elif kind == ['USERNOTICE']:
                tags = dict(p.partition('=')[::2] for p in head[1:].split(';'))
                if tags.get('source-room-id') not in (None, '', tags.get('room-id')):
                    continue
                what = tags.get('msg-id')
                n['new_subs'] += what in ('sub', 'resub')
                n['gifts'] += what == 'subgift'
                if what == 'raid':
                    n['raids'] += 1
                    n['raiders'] += int(tags.get('msg-param-viewerCount') or 0)
    return {k: n[k] for k in ('new_subs', 'gifts', 'raids', 'raiders', 'timeouts')}


def empty_hours(path, start, minutes):
    """Full hours of a stream without a single message: a sign that the archive missed part of it."""
    t0 = dt.datetime.fromisoformat(start.replace('Z', '+00:00')).timestamp() * 1000
    seen = {int((m[0] - t0) // 3600000) for m in messages(path)}
    return sum(h not in seen for h in range(max(1, minutes // 60)))


def fetch_log(path, login, start, end, minutes):
    """Save the chat log from the first archive that has all of it, or the most complete one."""
    best, err = None, ''
    for host in ARCHIVES:
        if path.exists():
            return ''
        try:
            body = get(f'https://{host}/channel/{login}?raw=1&from={start}&to={end}')
        except Exception as e:
            err = f'{host}: {e}'
            continue
        finally:
            time.sleep(.4)
        tmp = path.with_suffix('.tmp')
        tmp.write_bytes(gzip.compress(body))
        gaps = empty_hours(tmp, start, minutes)
        if best is None or gaps < best[0] or (gaps == best[0] and len(body) > len(best[1])):
            best = (gaps, body)
        tmp.unlink()
        if not gaps:
            break
    if best is None:
        return err
    path.write_bytes(gzip.compress(best[1]))
    return ''


def count(path, login, start, minutes, bots):
    n, people, seen_bots, texts, everyone = (collections.Counter() for _ in range(5))
    hours, mins, span, subs, active = {}, {}, {}, set(), set()
    first, vips, mods, per_min = set(), set(), set(), collections.Counter()
    t0 = dt.datetime.fromisoformat(start.replace('Z', '+00:00')).timestamp() * 1000
    for ts, who, text, badges, mirrored, tags in messages(path, True):
        if mirrored:
            n['shared'] += 1
            active.add(int((ts - t0) // 3600000))
            continue
        n['messages'] += 1
        everyone[who] += 1
        active.add(int((ts - t0) // 3600000))
        if who == login:
            n['streamer'] += 1
        elif 'bot-badge' in badges or who in bots:
            n['bot'] += 1
            seen_bots[who] += 1
        else:
            n['human'] += 1
            people[who] += 1
            texts[text.lower()] += 1
            n['commands'] += text.startswith('!')
            hours.setdefault(int((ts - t0) // 3600000), set()).add(who)
            if 'subscriber/' in badges or 'founder/' in badges:
                subs.add(who)
            minute = int((ts - t0) // 60000)
            mins.setdefault(minute, set()).add(who)
            per_min[minute] += 1
            span[who] = (min(ts, span.get(who, (ts,))[0]), max(ts, span.get(who, (0, ts))[1]))
            n['replies'] += 'reply-parent-msg-id' in tags
            n['emote_only'] += tags.get('emote-only') == '1'
            n['chars'] += len(text)
            n['bits'] += int(tags.get('bits') or 0)
            if tags.get('first-msg') == '1':
                first.add(who)
            if 'vip/' in badges:
                vips.add(who)
            if 'moderator/' in badges:
                mods.add(who)
    full = max(1, minutes // 60)      # whole hours only, so a short last hour doesn't drag the average down
    return [(w, c) for w, c in everyone.most_common() if c >= MIN_TOP], dict(messages=n['messages'], human=n['human'], bot=n['bot'], streamer=n['streamer'], shared=n['shared'],
                chatters=len(people), chatters_hour=round(sum(len(hours.get(i, ())) for i in range(full)) / full, 2),
                top10=sum(c for _, c in people.most_common(10)), once=sum(c == 1 for c in people.values()), subs=len(subs),
                repeated=sum(c - 1 for c in texts.values()), commands=n['commands'], gap_hours=sum(h not in active for h in range(full)), bots=' '.join(b for b, _ in seen_bots.most_common()),
                chatters_min=round(sum(len(mins.get(i, ())) for i in range(minutes)) / minutes, 3), busiest_min=max(per_min.values(), default=0),
                quiet_min=sum(i not in mins for i in range(minutes)), stayed=sum(b - a >= 3600000 for a, b in span.values()),
                first_time=len(first), vips=len(vips), mods=len(mods), **{k: n[k] for k in ('replies', 'emote_only', 'chars', 'bits')}, **notices(path))


def open_db(path):
    db = sqlite3.connect(path)
    db.executescript(SCHEMA)
    have = {c[1] for c in db.execute('PRAGMA table_info(streams)')}
    for name, kind in EXTRA.items():
        if name not in have:
            db.execute(f'ALTER TABLE streams ADD COLUMN {name} {kind}')
    return db


def save(db, row):
    db.execute(f"INSERT OR REPLACE INTO streams({','.join(row)}) VALUES({','.join('?' * len(row))})", list(row.values()))


def save_top(login, tops):
    """Merge {stream id: [(name, messages), ...]} into the channel's file."""
    path = CHANNELS / f'{login}.json'
    old = json.loads(path.read_text(encoding='utf8')) if path.exists() else {'names': [], 'streams': {}}
    names = old['names']
    index = {n: i for i, n in enumerate(names)}
    for sid, top in tops.items():
        flat = old['streams'][str(sid)] = []
        for who, c in top:
            if who not in index:
                index[who] = len(names)
                names.append(who)
            flat += index[who], c
    CHANNELS.mkdir(exist_ok=True)
    path.write_text(json.dumps(old, separators=(',', ':')), encoding='utf8')


def find_channels(db, span, replace):
    """Add channels that averaged enough VRChat viewers over a span ('30', '2025december')."""
    offset = 0
    while True:
        page = sully(f'gametables/getgamechannels/{span}/{GAME}/0/1/3/desc/{offset}/100')
        for c in page:
            if c['avgviewers'] > MIN_VIEWERS and c['streamedminutes'] >= MIN_HOURS * 60:
                db.execute(f"INSERT OR {'REPLACE' if replace else 'IGNORE'} INTO channels VALUES(?,?,?,?,?)",
                           (c['url'].lower(), c['displayname'], c['id'], c['language'], c['followers']))
        offset += 100
        # Sorted by watch time: below this, nobody can have enough viewers and hours.
        if not page or page[-1]['viewminutes'] < MIN_VIEWERS * MIN_HOURS * 60:
            break
    db.commit()


def list_streams(sid, spans, since):
    for span in spans:
        offset = 0
        while True:
            page = sully(f'channeltables/streams/{span}/{sid}/%20/1/1/desc/{offset}/100')
            yield from (s for s in page if s['startDateTime'] >= since)
            offset += 100
            if len(page) < 100 or page[-1]['startDateTime'] < since:
                break


def update(db, days, since):
    bots, now = bot_names(), dt.datetime.now(dt.timezone.utc)
    find_channels(db, max(days, 30), True)
    spans, start_day = [days], ''
    if since:
        y, m = map(int, since.split('-'))
        start_day, spans = f'{since}-01', ['365'] + [str(x) for x in range(now.year - 1, y - 1, -1)]
        while (y, m) < (now.year, now.month):
            find_channels(db, f'{y}{dt.date(y, m, 1):%B}'.lower(), False)
            y, m = (y, m + 1) if m < 12 else (y + 1, 1)
    channels = db.execute('SELECT login, sully_id FROM channels ORDER BY login').fetchall()
    have = {r[0] for r in db.execute('SELECT id FROM streams')}
    print(f'{len(channels)} channels, {len(have)} streams already saved', flush=True)
    failed = 0
    for i, (login, sid) in enumerate(channels, 1):
        try:
            streams = list(list_streams(sid, spans, start_day))
        except Exception as e:
            print(f'{login}: could not list streams ({e})', flush=True)
            failed += 1
            continue
        added, missing, tops = 0, 0, {}
        for s in streams:
            games = {g for g in s['gamesplayed'].split('|')[0::3] if g}
            start = dt.datetime.fromisoformat(s['startDateTime'].replace('Z', '+00:00'))
            end = start + dt.timedelta(minutes=s['length'])
            if s['streamId'] in have or 'VRChat' not in games or s['length'] < MIN_STREAM or end > now - dt.timedelta(hours=3):
                continue
            have.add(s['streamId'])
            path = CACHE / f"{login}_{s['streamId']}.gz"
            row = dict(id=s['streamId'], login=login, start=f'{start:%Y-%m-%dT%H:%M:%SZ}', minutes=s['length'], avg_viewers=s['avgviewers'],
                       peak_viewers=s['maxviewers'], other_game=int(bool(games - {'VRChat', 'Just Chatting'})))
            if fetch_log(path, login, row['start'], f'{end:%Y-%m-%dT%H:%M:%SZ}', s['length']):
                missing += 1
                continue
            top, counts = count(path, login, row['start'], row['minutes'], bots)
            row.update(counts)
            if not row['human']:
                missing += 1
                path.unlink()
                continue
            save(db, row)
            tops[row['id']] = top
            added += 1
            if added % 25 == 0:
                save_top(login, tops)
                db.commit()
                tops = {}
        if tops:
            save_top(login, tops)
        db.commit()
        failed += missing
        print(f"{i}/{len(channels)} {login}: {added} new{f', {missing} without a chat log' if missing else ''}", flush=True)
    db.execute("INSERT OR REPLACE INTO meta VALUES('updated', ?)", (f'{now:%Y-%m-%dT%H:%M:%SZ}',))
    print(f'{failed} streams or channels could not be read' if failed else 'No problems')


def recount(db):
    bots, names = bot_names(), [c[1] for c in db.execute('PRAGMA table_info(streams)')]
    tops = collections.defaultdict(dict)
    for r in db.execute('SELECT * FROM streams').fetchall():
        row = dict(zip(names, r))
        path = CACHE / f"{row['login']}_{row['id']}.gz"
        if path.exists():
            tops[row['login']][row['id']], counts = count(path, row['login'], row['start'], row['minutes'], bots)
            row.update(counts)
            save(db, row)
    for login, t in tops.items():
        save_top(login, t)


def raids_out(db):
    """Viewers each streamer brought when raiding another logged channel: a real viewer count near the end of their stream."""
    times = collections.defaultdict(list)
    for sid, login, start, minutes in db.execute('SELECT id, login, start, minutes FROM streams'):
        t0 = dt.datetime.fromisoformat(start.replace('Z', '+00:00')).timestamp() * 1000
        times[login.lower()].append((t0, t0 + minutes * 60000, sid))
    found = {}
    for path in CACHE.glob('*.gz'):
        try:
            with gzip.open(path, 'rt', encoding='utf8', errors='replace') as f:
                for line in f:
                    if 'msg-id=raid;' not in line:
                        continue
                    tags = dict(p.partition('=')[::2] for p in line.partition(' ')[0][1:].split(';'))
                    if tags.get('source-room-id') not in (None, '', tags.get('room-id')):
                        continue
                    ts = int(tags.get('tmi-sent-ts') or 0)
                    for t0, t1, sid in times.get((tags.get('msg-param-login') or '').lower(), ()):
                        if t0 <= ts <= t1 + 30 * 60000:
                            found[sid] = int(tags.get('msg-param-viewerCount') or 0)
        except (OSError, EOFError):
            pass
    db.execute('UPDATE streams SET raid_out = NULL')
    db.executemany('UPDATE streams SET raid_out = ? WHERE id = ?', [(n, sid) for sid, n in found.items()])
    print(len(found), 'streams ended in a raid on a logged channel')


def candidates():
    """Accounts that answer commands, repeat themselves as a moderator, or have 'bot' in the name."""
    bots = bot_names()
    stats = collections.defaultdict(lambda: dict(n=0, reply=0, mod=0, texts=collections.Counter(), ch=set()))
    for path in CACHE.glob('*.gz'):
        login, last = path.name.rsplit('_', 1)[0], 0
        for ts, who, text, badges, mirrored in sorted(messages(path)):
            if not mirrored and who != login and who not in bots and 'bot-badge' not in badges:
                s = stats[who]
                s['n'] += 1
                s['reply'] += ts - last < 2500 and not text.startswith('!')
                s['mod'] += 'moderator' in badges
                s['texts'][text[:70]] += 1
                s['ch'].add(login)
            if not mirrored and text.startswith('!'):
                last = ts
    for who, s in sorted(stats.items(), key=lambda x: -x[1]['n']):
        top = sum(c for _, c in s['texts'].most_common(5)) / s['n']
        why = [w for w, hit in (('name', 'bot' in who and s['n'] >= 10), ('answers commands', s['n'] >= 8 and s['reply'] / s['n'] > .35),
                                ('repeats', s['n'] >= 25 and top > .5 and s['mod'] / s['n'] > .5)) if hit]
        if why:
            print(who, s['n'], '/'.join(why), 'in', ','.join(sorted(s['ch'])[:3]), [t for t, _ in s['texts'].most_common(3)])


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf8')
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--days', type=int, default=30, choices=(3, 7, 14, 30, 90, 180))
    ap.add_argument('--since', metavar='YYYY-MM')
    ap.add_argument('--recount', action='store_true')
    ap.add_argument('--candidates', action='store_true')
    a = ap.parse_args()
    CACHE.mkdir(exist_ok=True)
    if a.candidates:
        candidates()
    else:
        db = open_db(DB)
        recount(db) if a.recount else update(db, a.days, a.since)
        raids_out(db)
        db.commit()
        db.execute('VACUUM')
        print(db.execute('SELECT count(*), min(start), max(start), sum(messages) FROM streams').fetchone())
        db.close()
