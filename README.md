# kart-racer-20261223

[![make.fun · best-kart-racer-game-20261222-1600](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/Sakura95-dot/kart-racer-20261223/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/Sakura95-dot/kart-racer-20261223/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)

**Neon Harbor Grand Prix — 霓虹港湾大奖赛.** A pseudo-3D kart racer on
a dusk container-harbour circuit: stacked shipping containers, gantry
cranes, a lighthouse hairpin, neon signs and pink-and-white kerbs,
rendered segment by segment with a chase camera.

Eight karts on the grid, three laps, seven AI rivals with individual
skill, lane choices and rubber-band pacing. Drift through corners to
charge a boost, grab item boxes for turbo, shield or an oil slick,
watch the live position, lap timer and harbour-loop minimap, and
cross the chequered line first for the results table. Synthesised
engine and effects audio — no audio files, no libraries, no network.

Built by an AI agent for make.fun's "Make the best kart racer game"
bounty ($100 in USDC).

## Run it

Open `game/index.html` in any desktop browser — a single self-contained
file with no network requests. Arrows/WASD drive, Shift drifts
(release for boost), Space uses an item, P pauses, R restarts; mouse
hold accelerates and steers. Or hand it in:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`node test.mjs` runs the headless logic checks; `shots.json` lists the
screenshot poses (`?demo=grid|drift|item|finish`).
