# Boost-X daily 20261217-2000

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261217-2000.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261217-2000/Ranger-putih/boost-x-daily-20261217-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261217-2000/Ranger-putih/boost-x-daily-20261217-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000)

Four quote posts from @RangerPutihsr12 on X, each answering a different
newest post by @makefunai (Nimvo, ZenMode, the token launch radar winner
and Swipefast), entered in the
[make.fun bounty](https://make.fun/bounty/boost-x-daily-20261217-2000)
"Boost make.fun's newest posts on X" ($100 across 50 places).

- `POSTS.json` names the four posts; each carries make.fun, @makefunai and
  the entrant's play code, and each answered make.fun post is liked from
  the same X account.
- `main.ts` (Node 22, standard library only, no network) validates
  `POSTS.json` and copies it to the output directory unchanged.
- Score is likes + 2 x reposts + 2 x quotes across the four posts, read by
  make.fun at the deadline (19 Dec 2026, 03:00 WIB).

Run locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

MIT licensed; see `LICENSE`.
