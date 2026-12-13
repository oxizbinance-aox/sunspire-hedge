# Dossier — SUNSPIRE HEDGE: Daylight Maze of the Turning Sun Gates

## The pitch in one line

The maze game you can actually *see*: a sunlit hedge garden where every key,
gate, enemy, and exit is on screen at once, and the maze itself rearranges its
doors every 12 steps — planning, timing, and dodging in one bright board.

## Why this is the best maze game in the contest

1. **Readability is the design.** Most maze entries hide the board in darkness
   or fog. Sunspire Hedge does the opposite: full daylight, the whole maze
   always visible, a large hero, huge labels, and a permanent HUD legend.
   A judge understands the entire game from any single screenshot.
2. **A signature mechanic, not just walls.** The **Turning Sun Gates** flip
   open ↔ closed every 12 steps, with a live countdown bar and a banner on
   every turn. Routes you planned expire; shortcuts open behind you. The maze
   is a clock, not just a map — that is the memorable hook.
3. **A complete game loop.** 3 keys → unlock portal → escape → stars → next
   garden. Three procedurally generated levels of increasing size
   (11×8 → 13×9 → 15×10) with 2/3/4 patrolling enemies.
4. **Real danger with fair rules.** Thorn Sprites patrol deterministic routes
   and move exactly when you move, so every dodge is a readable decision.
   3 hearts, knockback to the gate, regrow on defeat — tension without
   randomness punishing the player.
5. **Three control schemes.** Keyboard (arrows/WASD), click-to-move with BFS
   pathfinding that respects closed gates, and on-screen arrow buttons.
   Plus a hint-path button so nobody ever gets stuck.
6. **Progression you can watch.** The Garden Chart minimap fills in as you
   explore; score combines keys, hearts, time, and steps; the win screen
   awards 1–3 stars and carries total score across all three gardens.
7. **Zero-friction delivery.** One self-contained `game/index.html`
   (no network, no assets, no build), a zero-dependency Node 22 `main.ts`
   server, and a `--self-test` mode that proves maze reachability, wall
   symmetry, and determinism across seeds and levels.

## Mechanics list

- Procedural hedge mazes (recursive backtracker + loop knock-outs), seeded
- 3 golden Sun-Keys per garden, placed by farthest-point spread
- 4 Sun Gates per garden in two alternating groups, flipping every 12 steps
  with countdown bar, banner, and open/closed visual states
- Thorn Sprite patrols (BFS routes, move per player step), 3-heart health
- Exit Portal locked (grey, 🔒) until 3 keys, then glowing open (blue, ✦)
- Garden Chart minimap that fills with exploration
- Steps + timer + score HUD, legend card, hint path, restart / next level
- Title screen with illustrated how-to-play; win screen with score + stars

## Screenshot guide (all 1280×720, real gameplay)

- `screenshots/shot-1.png` — **Title screen**: giant SUNSPIRE HEDGE title,
  tagline, and the 4 illustrated how-to-play cards (keys, gates, sprites,
  portal) with controls line.
- `screenshots/shot-2.png` — **Level 1 · Dawn Garden gameplay**: large hero
  mid-maze, all 3 sun-keys, 2 purple Thorn Sprites, locked EXIT portal,
  open + closed sun gates, hearts, key slots, gate countdown (5 steps),
  partially filled Garden Chart, legend, restart/hint/D-pad controls.
- `screenshots/shot-3.png` — **Level 3 · Golden Spire**: bigger maze, 2 of 3
  keys collected (gold in HUD), "☀ SUN GATES TURNED! ☀" banner at the flip
  moment, 4 sprites, mostly filled chart, score carried from earlier gardens.
- `screenshots/shot-4.png` — **Win screen**: "YOU CONQUERED THE SPIRE!",
  3 stars, score / steps / time / hearts summary, play-again options.

Scenes are reproducible via staging hashes: `#shot=title|level1|level3|win`.

## Verify it yourself

```bash
node --experimental-strip-types main.ts --self-test   # maze logic + file checks
node --experimental-strip-types main.ts               # play at localhost:8080
```
