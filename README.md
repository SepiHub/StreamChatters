# StreamChatters

How active is each VRChat streamer's chat compared with how many viewers they have? The site lists Twitch channels that
average over 100 viewers in VRChat, with bots and the streamer's own messages taken out, for any dates you pick.

**Live site:** https://sepihub.github.io/StreamChatters/ (GitHub Pages, from the `main` branch)

An odd number is a reason to look closer, not proof of viewbotting. Raids, lurkers, sleep or DJ streams, chat
restrictions, embeds and language all move these numbers too.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | The page |
| `assets/style.css`, `assets/app.js` | Styles, calendar, chart and table |
| `data/chat.sqlite` | The database, one row per stream. The page reads it in the browser with sql.js |
| `tools/update.py` | Adds new streams to the database |
| `tools/bots.txt` | Accounts counted as bots |

The database holds totals per stream only, no chat messages and no names of people chatting. Full chat logs stay in
`cache/` on the computer that runs the update and are not committed.

## Updating the data

Needs Python 3.9 or newer and no packages. Run it at least once every 30 days so no streams are missed.

1. `python tools/update.py`
2. Optional: `python tools/update.py --candidates` lists accounts that look like new bots. Add the real ones to
   `tools/bots.txt`, then run `python tools/update.py --recount`.
3. Commit and push `data/chat.sqlite` (and `tools/bots.txt`). The site updates within a couple of minutes.

To go further back, use `python tools/update.py --since 2025-08`. That takes hours, and the chat archives hold little from
before mid-2025. It can be stopped and started again; it only fetches streams it doesn't have.

## Where the data comes from

- **Viewers:** [SullyGnome](https://sullygnome.com/game/vrchat/30/watched), average and peak per stream.
- **Chat:** the public Twitch chat archives [logs.twitchmetrics.xyz](https://logs.twitchmetrics.xyz),
  [logs.cyex.app](https://logs.cyex.app) and
  [logs.spanix.team](https://logs.spanix.team), cut to each stream's start and end. Streams with a full hour of no messages
  are left out, because that nearly always means the archive was down.

Not affiliated with Twitch or VRChat.
