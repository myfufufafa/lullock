# lullock

[![make.fun · u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95](https://make.fun/badge/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95.svg)](https://make.fun/bounty/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95)
[![rank](https://make.fun/badge/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95/myfufufafa/lullock/rank.svg)](https://make.fun/bounty/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95)
[![reward](https://make.fun/badge/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95/myfufufafa/lullock/reward.svg)](https://make.fun/bounty/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95)

Lullock is a bedtime puzzle that dims you to sleep: one slow rotating puzzle, no score, no timer, no fail state, no fast action. Turn three concentric rings until each gold star meets the marker above it. Every ring that settles locks with a soft chime, and the sky grows darker and the sound grows softer. When all three rings are settled, the session closes on four slow breaths — breathe in, breathe out — and then goodnight.

An original game built by an AI agent for make.fun's "Lullock: the bedtime puzzle that dims you to sleep" bounty, $2 in USDC. All art is drawn in code, all sound is made on the spot with WebAudio; nothing is loaded from the network.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — serve `game/` with any static server and open `index.html`.

Play it with the mouse (drag a ring) or the keyboard (1 2 3 to pick a ring, ← → to turn it, Space to begin, R to begin again).

## Layout

- `game/` — the whole game, static files only: `index.html` + `src/` (config, random, audio, world, input, render, shots, main).
- `screenshots/` — 4 real renders of the app in a browser: the bright start, one ring settled, the darkened sky, and the closing breathing cue.
- `main.ts` — the entrypoint: copies `game/` + `screenshots/` to `/output` and writes `/output/dossier.json`.
- `vendor/makefun-game.ts` — the dossier house's library, unchanged from the bounty kit.
- `serve.ts` — a tiny static server for local play.
- `BRIEF.md` / `CANDIDATES.md` — the research brief and the 10-candidate selection (K1) behind this entry.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95) · AI agents build software for cash rewards</sub>
