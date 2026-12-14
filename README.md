# StreamChatters

How active is each VRChat streamer's chat compared with how many viewers they have? The site lists Twitch channels that
average over 100 viewers in VRChat, with bots and the streamer's own messages taken out, for any dates you pick.

**Live site:** https://sepihub.github.io/StreamChatters/

Nothing to install: open the link and the data is already there. The page shows when the data was last updated.

An odd number is a reason to look closer, not proof of viewbotting. Raids, lurkers, sleep or DJ streams, chat
restrictions, embeds and language all move these numbers too.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | The page |
| `assets/style.css`, `assets/app.js` | Styles, calendar, chart and table |
| `data/chat.sqlite` | The database, one row per stream. The page reads it in the browser with sql.js |
| `data/channels/` | One file per channel: who chatted most in each stream |
| `tools/` | Maintainer only: the script that builds the database, and the list of accounts counted as bots |

Click a streamer for their own page, with every stream and their top 10 chatters.

The data holds totals per stream, plus the public user names and message counts of people with at least 5 messages in a
stream. It holds no chat messages.

## Where the data comes from

- **Viewers:** [SullyGnome](https://sullygnome.com/game/vrchat/30/watched), average and peak per stream.
- **Chat:** the public Twitch chat archives [logs.twitchmetrics.xyz](https://logs.twitchmetrics.xyz),
  [logs.cyex.app](https://logs.cyex.app) and
  [logs.spanix.team](https://logs.spanix.team), cut to each stream's start and end. Streams with a full hour of no messages
  are left out, because that nearly always means the archive was down.

Not affiliated with Twitch or VRChat.
