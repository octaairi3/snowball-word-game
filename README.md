# snowball-word-game

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/octaairi3/snowball-word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/octaairi3/snowball-word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

SNOWBALL is a word game about growth by insertion. A three-letter seed such as AND grows one letter at a time — AND → SAND → STAND → STRAND → STRANDS — where each turn inserts exactly one new letter and every letter already there stays, in order. Reach seven letters to complete a snowball, finish three snowballs to win the run, and choose paths carefully: some legal growths melt because no word in the dictionary grows from them. The board counts the growths left and how many keep a path to seven, hints name a safe insertion, and every refused guess explains the exact rule it broke. Plain static files, no install, no network: open it in desktop Chrome and play with keyboard or mouse.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a desktop browser. Type letters, Backspace erases, Enter grows, ? spends a hint, Esc melts the snowball. The hand-in program is `main.ts`: `MAKEFUN_OUTPUT_DIR=out node main.ts` writes the dossier the judge reads.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
