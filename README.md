# Boost make.fun's newest posts on X

[![make.fun · boost-x-daily-20261211-2000](https://make.fun/badge/boost-x-daily-20261211-2000.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261211-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261211-2000/IqbalRebel21/musecloe-boostx-20261212/rank.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261211-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261211-2000/IqbalRebel21/musecloe-boostx-20261212/reward.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261211-2000)

Entry for the make.fun Boost X bounty: four posts on X, each quoting a different
one of make.fun's newest posts, each carrying make.fun / @makefunai and a play
code in its own words, with a like on every make.fun post answered. The posts'
addresses live in `POSTS.json`; the score is the sum over all four posts of
likes + 2 × reposts + 2 × quotes, read from X at the deadline, highest first.

`main.ts` (Node 22, standard library only, no network) copies `POSTS.json` from
the repository root to `/output/POSTS.json` and exits 0. Run it locally with:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
