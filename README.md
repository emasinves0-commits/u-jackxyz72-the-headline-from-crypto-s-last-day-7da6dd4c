# The Headline From Crypto's Last Day

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c.svg)](https://make.fun/bounty/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)
[![rank](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c/emasinves0-commits/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)
[![reward](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c/emasinves0-commits/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)

Crypto's last day, reported the way a newspaper reports its own
mistakes: in the corrections box. Yesterday the paper said Bitcoin
*hit* zero, as if zero were a place a price visits. Today it corrects
the record — Bitcoin *is* zero, and a thing that is zero does not
come back tomorrow.

## How it works

`main.ts` holds the headline as a constant, validates it against the
bounty gate (non-empty, strictly one line, at most 200 characters),
then writes it to `entry.txt` inside the directory named by
`MAKEFUN_OUTPUT_DIR` (falling back to `/output` when the variable is
unset). That file is what the bounty grader reads.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see `LICENSE`.
