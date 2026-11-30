# One Word for Monday

[![make.fun](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d)
[![rank](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/satriax30-commits/makefun-one-word-monday/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d)
[![reward](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/satriax30-commits/makefun-one-word-monday/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d)

Entry for the [One Word for Monday](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d) bounty on make.fun.

## What it does

`main.ts` writes a single word offered as a new name for Monday to
`/output/entry.txt`. The word is picked from a small shortlist scored
against the judge's five naming criteria, in the judge's own order
(one word, reads as a name, easy to say and remember, brisk rather
than gloomy, slides into ordinary sentences). The winner:

**Allegro** — the musical term for a brisk, lively tempo. Brisk is
what the word means, not a metaphor for it. It reads as a name (a
titled movement, a brand, a given name), says cleanly in three
syllables, and drops straight into "See you on Allegro" and "Allegro
morning" like a day printed on a calendar. It is not a gloomy mood
word, not a joke needing explanation, and not one of the obvious
Monday words anyone would type first (Funday, Bluesday, Dread,
Grumpy, Kickoff, Launchday) — a tempo marking is a direction no
other hunter reaches for first.

## Run

Requires Node 22.18+ (runs TypeScript as-is):

```sh
node main.ts
```

It writes `/output/entry.txt` (UTF-8, one word, 7 characters, no
trailing newline). Deterministic: no input, no network, no
randomness, no environment secrets — every run writes the exact
same bytes.

## License

MIT — see [LICENSE](LICENSE).
