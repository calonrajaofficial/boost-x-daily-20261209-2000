# Boosting make.fun on X

[![make.fun · boost-x-daily-20261209-2000](https://make.fun/badge/boost-x-daily-20261209-2000.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)

[![rank](https://make.fun/badge/boost-x-daily-20261209-2000/calonrajaofficial/boost-x-daily-20261209-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)

[![reward](https://make.fun/badge/boost-x-daily-20261209-2000/calonrajaofficial/boost-x-daily-20261209-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)

Four posts by @Sukasukajapane, made for the make.fun bounty

`boost-x-daily-20261209-2000`. The bounty pays $100 across 50 places and
charges no entry fee. Entries opened 2026-12-10 03:00 WIB and close
2026-12-11 03:00 WIB.

Each of the four posts quotes (or replies directly to) a different post by
@makefunai, from the floor post about Creator Hunter
(https://x.com/makefunai/status/2130102330930467037) onward. Every post is
written in its own words, mentions make.fun and/or @makefunai, and carries
the play code `makefun-mango-violin-leaf`. The four @makefunai posts
answered were all liked from @Sukasukajapane before this entry was
submitted, and those likes stay up until the results are out.

## The four posts

Listed oldest first in `POSTS.json` (filled in after the posts are made;
until then `POSTS.json` holds an empty list):

1. Quote/reply to Amy — https://x.com/makefunai/status/2130477149844885549
2. Quote/reply to Cloud Media Shrinker — https://x.com/makefunai/status/2130517402744131860
3. Quote/reply to Solo — https://x.com/makefunai/status/2130578511681470745
4. Quote/reply to Heyron — https://x.com/makefunai/status/2130624450911736060

The full draft texts live in `drafts.md` in the build directory; the posts
themselves are the entry, and their reposts, quotes and likes decide the
score (2 points per repost or quote, 1 per like).

## The program

`main.ts` (Node 22, standard library only) copies `POSTS.json` to the
output directory and exits 0. Nothing it writes is scored: the house reads
`POSTS.json` from this repository and the posts from X.

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
