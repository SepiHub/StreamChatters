# Maintainer notes

Only for whoever updates the dataset. Visitors to the site don't need any of this.

## Updating the data

Needs Python 3.9 or newer and no packages. Run it at least once every 30 days so no streams are missed.

1. `python tools/update.py`
2. Optional: `python tools/update.py --candidates` lists accounts that look like new bots. Add the real ones to
   `tools/bots.txt`, then run `python tools/update.py --recount`.
3. Commit and push `data/chat.sqlite` (and `tools/bots.txt`). The site updates within a couple of minutes.

To go further back, use `python tools/update.py --since 2025-08`. That takes hours, and the chat archives hold little from
before mid-2025. It can be stopped and started again; it only fetches streams it doesn't have.

Full chat logs stay in `cache/` on the computer that runs the update and are not committed.
