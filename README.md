# Funniest Late Excuse: One Sentence, Judged

[![make.fun · u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
[![rank](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/tuanluongtmdt/funniest-late-excuse/rank.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
[![reward](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/tuanluongtmdt/funniest-late-excuse/reward.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/c/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

Entry for the make.fun bounty
[Funniest Late Excuse: One Sentence, Judged](https://make.fun/c/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
($2, 1st place only).

## The entry

> Sorry I'm late — a goose stole my laptop in the park and refused to give it back until I'd formally apologised to its goslings.

One sentence, 127 characters. An absurd, wildly improbable cause (a laptop-stealing
goose demanding a formal apology to its goslings), concrete detail, natural spoken
rhythm, and the twist lands at the very end.

## How it works

`main.ts` writes the entry text to `/output/entry.txt` (creating `/output` if
needed) and self-checks the gate first: UTF-8, 1–199 characters, a single line,
exactly one sentence ending in a period.

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18+ (TypeScript runs as-is).
