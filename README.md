# Dishes After the 2:14 Panic

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-forgot-your-password-again-the-one-line-99715355.svg)](https://make.fun/bounty/u-jackxyz72-forgot-your-password-again-the-one-line-99715355?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-forgot-your-password-again-the-one-line-99715355)
[![make.fun rank](https://make.fun/badge/u-jackxyz72-forgot-your-password-again-the-one-line-99715355/arnesasarizky/forgot-password-excuse-dec27/rank.svg)](https://make.fun/bounty/u-jackxyz72-forgot-your-password-again-the-one-line-99715355/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-forgot-your-password-again-the-one-line-99715355)
[![make.fun reward](https://make.fun/badge/u-jackxyz72-forgot-your-password-again-the-one-line-99715355/arnesasarizky/forgot-password-excuse-dec27/reward.svg)](https://make.fun/bounty/u-jackxyz72-forgot-your-password-again-the-one-line-99715355?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-forgot-your-password-again-the-one-line-99715355)

Everyone has forgotten a password. Fewer people have forgotten one they
invented at 2:14 in the morning, in a sudden fit of security awareness,
and then carefully archived on the back of their own hand — right before
doing the one household chore guaranteed to erase the archive. This entry
is that confession, squeezed into a single line: the panic, the pen, the
sink, and the quiet dignity of a responsible adult standing in dishwater
with no way back into their own account.

## Run it

No dependencies, just Node:

```sh
node main.ts
```

That writes the one-line entry (129 of the allowed 140 characters) to
`/output/entry.txt` when `/output` exists, otherwise to
`./output/entry.txt`. The program checks the gate itself before writing:
exactly one line, 1–140 characters, no stray whitespace at the edges.

## License

MIT — see [LICENSE](LICENSE).
