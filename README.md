[![Bounty](https://make.fun/badge/boost-x-daily-20261230-2000.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261230-2000/siguzam/boost-x-20261230-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261230-2000/siguzam/boost-x-20261230-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000)

# Boost X Daily Entry

This entry contains four public quote posts on X that boost make.fun. Each quote has its own play code, and each quoted make.fun target was liked.

## Quote posts and play codes

1. [Quote post](https://x.com/S1guzam/status/2138392160387170692) — `makefun-lanyard-lily-grove`
2. [Quote post](https://x.com/S1guzam/status/2138393900205392216) — `makefun-plaza-yogurt-shamrock`
3. [Quote post](https://x.com/S1guzam/status/2138394084612136984) — `makefun-windmill-linnet-rain`
4. [Quote post](https://x.com/S1guzam/status/2138392750857101804) — `makefun-nebula-chain-satchel`

## Run

With Node 22, run:

```sh
node main.ts
```

The validator reads `POSTS.json` from `MAKEFUN_BOT_DIR` or `/bot`. It writes the verified JSON to `MAKEFUN_OUTPUT_DIR` or `/output`, creating that directory when needed.

## Checks

The validator requires exactly four string URLs in the precise S1guzam X status format, rejects repeated quote IDs, and checks every list position against the expected quote ID for this round. List order identifies each scoring slot, while the embedded expected table also records the paired target ID and play code. On success it writes a pretty-printed copy with a final newline and prints the round slug with the verified count.
