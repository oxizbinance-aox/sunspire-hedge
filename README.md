# ☀ SUNSPIRE HEDGE — Daylight Maze of the Turning Sun Gates

[![make.fun · best-maze-game-20261212-1200](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/oxizbinance-aox/sunspire-hedge/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/oxizbinance-aox/sunspire-hedge/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)


A bright, cheerful daylight maze adventure in a single self-contained HTML file.
No network, no external assets, no build step — just open it and play.

![Title screen](screenshots/shot-1.png)
![Level 1 gameplay](screenshots/shot-2.png)

## How to play

You are the little sun-hatted explorer in a living hedge garden. In each of the
**3 gardens** (Dawn Garden → Noon Terrace → Golden Spire, procedurally generated
and growing in size every level):

1. **Collect all 3 golden Sun-Keys** ☀ hidden deep in the hedge.
2. **Mind the Sun Gates** — golden gates flip open ↔ closed **every 12 steps**.
   A big countdown bar in the HUD always shows how many steps remain before
   they turn, and a banner announces every turn.
3. **Dodge the Thorn Sprites** — purple spiky sprites patrol fixed routes and
   move one cell for every step you take. A touch costs 1 of your **3 hearts**
   and sends you back to the garden gate. Lose all 3 and the garden regrows.
4. **Escape through the Exit Portal** — it stays grey and locked until you hold
   all 3 keys, then it glows blue and sings you home.

Score rewards keys (300 each), leftover hearts, speed, and few steps.
Clear a garden to earn **1–3 stars**, then move on to the next, bigger garden.

## Controls

| Input | Action |
|---|---|
| Arrow keys / WASD | Move one cell |
| Mouse click on a path | Walk there automatically (pathfinding respects closed gates) |
| On-screen ▲ ◀ ▼ ▶ buttons | Move one cell |
| ★ Hint path button | Pink dots show the route to the next key (or the portal) |
| ↻ Restart button | Regrow the current garden with a fresh layout |

## HUD

- **Steps / Time / Score** counters, **hearts**, and the 3 **Sun-Key** slots
- **Portal state** pill: 🔒 PORTAL LOCKED → ✦ PORTAL OPEN!
- **Sun Gate countdown** bar + text ("Gates turn in N steps")
- **Garden Chart** minimap that fills in green as you explore, marking you,
  the remaining keys, and the portal
- **Legend** explaining every icon on the board

The whole maze is always visible in bright daylight — no fog, no darkness —
so every key, gate, sprite, and the portal can be planned around at a glance.

## Run it

Open `game/index.html` in any desktop browser, or serve it with the included
zero-dependency Node server (Node 22+):

```bash
node --experimental-strip-types main.ts            # http://localhost:8080/
node --experimental-strip-types main.ts --self-test # validate maze logic + files
```

`main.ts` is JS-compatible TypeScript, so plain `node main.ts` also works on
recent Node versions. The self-test mirrors the game's maze generator and
checks full reachability, wall symmetry, determinism, level scaling, and that
all shipped files contain the required mechanics.

## Tech notes

- Single file `game/index.html`: canvas rendering, seeded procedural mazes
  (recursive backtracker + loop knock-outs), BFS pathfinding for click-to-move,
  hints, key/portal placement, and sprite patrol routes.
- Screenshot staging hooks: append `#shot=title`, `#shot=level1`,
  `#shot=level3`, or `#shot=win` to stage each scene deterministically.

## License

MIT — see [LICENSE](LICENSE).
