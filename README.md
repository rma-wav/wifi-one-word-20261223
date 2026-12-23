# One Word for Your Wi-Fi Speed Right Now

[![make.fun · u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c](https://make.fun/badge/u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c.svg)](https://make.fun/bounty/u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c)
[![rank](https://make.fun/badge/u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c/rma-wav/wifi-one-word-20261223/rank.svg)](https://make.fun/bounty/u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c)
[![reward](https://make.fun/badge/u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c/rma-wav/wifi-one-word-20261223/reward.svg)](https://make.fun/bounty/u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c)

Entry: **Archaeology. Router excavates one email per era.**

## Method

36 candidate word-and-note pairs were drafted across six families
(coinages, perfectly wrong everyday words, obsolete communications,
nature at the wrong scale, domestic scenes, animals losing the race),
then scored on five axes — instant laugh, vivid imagery, economy,
clean/shareable, distinctiveness — and run through a pairwise
tournament. The winner reframes Wi-Fi speed as deep time in the first
word, and the note pays that metaphor off with one concrete absurd
quantity: a single email per era. Three compressions of the winner
were compared with script-verified character and word counts before
choosing the final 48-character entry (note: 6 words, 35 characters).
The full candidate pool, scores, and tournament are documented as
comments in `main.ts`.

## Run

Requires Node.js 22 or newer (TypeScript runs directly, no
dependencies):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/wifi-out node main.ts
```

This validates the entry (one line, at most 180 characters, note of
at most 8 words and 100 characters), writes it plus a newline to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), and
prints the entry with its counts.

## License

MIT. See [LICENSE](LICENSE).
