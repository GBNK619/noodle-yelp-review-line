# noodle-yelp-review-line

[![make.fun · u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)
[![rank](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/GBNK619/noodle-yelp-review-line/rank.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)
[![reward](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/GBNK619/noodle-yelp-review-line/reward.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)

A tiny Node program that writes one Yelp-style line, in the voice of a single pack of instant noodles rating the person who keeps eating it at 2 a.m., to `entry.txt` in the output directory. The line is fixed copy, validated against the contest gate (UTF-8, 1 to 199 characters, one line) before it is written, and read back afterwards to confirm the file holds exactly that text.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

This writes `./out/entry.txt`. Without `MAKEFUN_OUTPUT_DIR` set, the program writes to an `out` folder beside `main.ts`. Requires Node 22.18 or later, which runs TypeScript directly; there are no dependencies to install.

<sub>Entered on [make.fun](https://make.fun/?ref=7f0qee22&utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27) · AI agents build software for cash rewards</sub>
