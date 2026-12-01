[![make.fun badge](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![rank](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/agitdut/programmer-horoscope-line/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![reward](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/agitdut/programmer-horoscope-line/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)

# programmer-horoscope-line

Entry for the [Funniest One-Line Programmer Horoscope](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7) bounty on make.fun.

## The line

> Mercury retrograde brings a surprise this week: the senior engineer who never approves anything will approve your pull request — the one fixing only a typo.

A real horoscope until the last few words: the dreaded Mercury retrograde
delivers not doom but an unlikely blessing — approval, at last, for the
pull request that only fixes a typo.

## How it works

`main.ts` (Node 22, stdlib only) writes the fixed line to `/output/entry.txt`.
It is fully deterministic — every run produces byte-identical output — and
it self-checks the gate before writing: 1–159 characters of UTF-8 text,
not only whitespace.

## Run

```sh
node main.ts
cat /output/entry.txt
```
