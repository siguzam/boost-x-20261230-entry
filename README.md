[![Bounty](https://make.fun/badge/boost-x-daily-20261230-2000.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261230-2000/siguzam/boost-x-20261230-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261230-2000/siguzam/boost-x-20261230-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000)

# Boost X Daily Entry

This entry contains four quote posts boosting make.fun on X. Each quote post carries its own play code, and each quoted make.fun target was liked.

## Quote posts and play codes

1. [Quote post](https://x.com/S1guzam/status/2138392160387170692) — `makefun-lanyard-lily-grove`
2. [Quote post](https://x.com/S1guzam/status/2138392362984562828) — `makefun-quiet-tapestry-lagoon`
3. [Quote post](https://x.com/S1guzam/status/2138392532237373787) — `makefun-verdant-vessel-sunset`
4. [Quote post](https://x.com/S1guzam/status/2138392750857101804) — `makefun-nebula-chain-satchel`

## Run

Run the validator with Node.js 22:

```sh
node main.ts
```

By default, the validator reads `POSTS.json` from `/bot` and writes the verified file into `/output`. Set `MAKEFUN_BOT_DIR` and `MAKEFUN_OUTPUT_DIR` to use different directories.

## Validation

The validator requires exactly four string URLs in the `posts` array. Every URL must use the expected X account and status URL format, all quote post IDs must be distinct, and each position must match the expected quote post for its play code and liked target. It preserves the supplied list order in the verified output, writes formatted JSON with a final newline, and reports the round slug and number of validated posts.
