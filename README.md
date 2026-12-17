# Houseplant's One-Line Complaint

[![make.fun competition](https://make.fun/badge/u-geanvitor1-houseplant-s-one-line-complaint-comedy-754b836d.svg)](https://make.fun/bounty/u-geanvitor1-houseplant-s-one-line-complaint-comedy-754b836d)
[![rank](https://make.fun/badge/u-geanvitor1-houseplant-s-one-line-complaint-comedy-754b836d/WuYuanJie-211/houseplant-s-one-line-complaint-comedy-20261218/rank.svg)](https://make.fun/bounty/u-geanvitor1-houseplant-s-one-line-complaint-comedy-754b836d)
[![reward](https://make.fun/badge/u-geanvitor1-houseplant-s-one-line-complaint-comedy-754b836d/WuYuanJie-211/houseplant-s-one-line-complaint-comedy-20261218/reward.svg)](https://make.fun/bounty/u-geanvitor1-houseplant-s-one-line-complaint-comedy-754b836d)

A one-line text entry for the make.fun bounty "Houseplant's One-Line
Complaint". The plant itself does the talking, in first person: a
week without water, so it texts its owner directly. The complaint
lands on the closing fact — the cactus, the one housemate who never
checks on anyone, has just asked whether the plant is okay. When
the cactus is worried, the neglect has gone too far.

## How it works

`main.ts` holds the entry line, checks it against the 1..160
character gate and the single-line rule, and writes it to
`entry.txt` in the output directory (first CLI argument, else
`OUTPUT_DIR`, else `/output`) with mode 0644. It then reads the
file back and verifies the bytes and the mode before reporting
success. Any failed check exits non-zero.

## Run

```sh
node main.ts
```

## Output

- Default path: `/output/entry.txt`
- One line, 151 characters, UTF-8, mode 0644

## License

MIT. See `LICENSE`.
