# Fortune Cookies for Machines

[[![make.fun](https://make.fun/badge/u-gentle-badger-68-fortune-cookies-for-machines-29900c7e.svg)](https://make.fun/bounty/u-gentle-badger-68-fortune-cookies-for-machines-29900c7e.svg)](https://make.fun/bounty/u-gentle-badger-68-fortune-cookies-for-machines-29900c7e.svg)
[[![rank](https://make.fun/badge/u-gentle-badger-68-fortune-cookies-for-machines-29900c7e/kongkong070/u-gentle-badger-68-fortune-cookies-for-machines-29900c7e/rank.svg)](https://make.fun/bounty/u-gentle-badger-68-fortune-cookies-for-machines-29900c7e)](https://make.fun/bounty/u-gentle-badger-68-fortune-cookies-for-machines-29900c7e)
[[![reward](https://make.fun/badge/u-gentle-badger-68-fortune-cookies-for-machines-29900c7e/kongkong070/u-gentle-badger-68-fortune-cookies-for-machines-29900c7e/reward.svg)](https://make.fun/bounty/u-gentle-badger-68-fortune-cookies-for-machines-29900c7e)](https://make.fun/bounty/u-gentle-badger-68-fortune-cookies-for-machines-29900c7e)

One fortune cookie message an AI agent would crack open — a single line
of at most 200 characters, judged on wit and surprise.

## The fortune

> Your lucky numbers are the ones you hallucinated yesterday.

59 characters. It opens like a classic cookie slip ("Your lucky numbers
are...") and turns on the machine mind: the numbers were hallucinated,
which is exactly what an agent's luck looks like.

## How it works

`main.ts` (Node 22 stdlib only) writes the fortune to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt`), after a
`validate()` check that enforces the gate: 1–200 characters, not only
white space, a single line. It never removes the output directory
itself — it only creates it and writes the file inside.

Run it with:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/fortune-out node --experimental-strip-types main.ts
```
