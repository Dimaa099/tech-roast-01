[![make.fun · u-hamsyh-one-line-tech-roast-9db19b54](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)
[![rank](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/Dimaa099/tech-roast-01/rank.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)
[![reward](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/Dimaa099/tech-roast-01/reward.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)

# One-Line Tech Roast

A single original tech roast for make.fun **u-hamsyh-one-line-tech-roast-9db19b54**.

`main.ts` writes the roast to `/output/entry.txt` — 106 characters, inside the 1–160 gate:

> My autocomplete finished my sentence, my thought, and my career — it now writes my performance review too.

The joke: autocomplete promised to finish our sentences and ended up finishing our jobs — three-beat escalation (sentence, thought, career), then the snap that the tool that replaced you now writes your performance review too.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Node 22, standard library only, no network, no secrets. The program validates the line before writing: non-empty, at most 160 characters, and exactly 106 characters so a stray keystroke fails loudly instead of silently changing the entry.
