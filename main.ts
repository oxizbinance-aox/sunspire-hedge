// SUNSPIRE HEDGE — Daylight Maze of the Turning Sun Gates
// Node 22+, zero dependencies. Written in JS-compatible TypeScript so it runs
// both as:  node --experimental-strip-types main.ts [--self-test] [--port 8080]
// and as plain Node. Serves game/ statically; --self-test validates the maze
// generation logic (mirrored from game/index.html) and the shipped files.
import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));
const GATE_PERIOD = 12;
const LEVELS = [
  { name: "DAWN GARDEN", w: 11, h: 8, sprites: 2 },
  { name: "NOON TERRACE", w: 13, h: 9, sprites: 3 },
  { name: "GOLDEN SPIRE", w: 15, h: 10, sprites: 4 },
];

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Recursive-backtracker maze, identical algorithm to game/index.html.
function genMaze(w, h, rng) {
  const c = [];
  for (let y = 0; y < h; y++) { c.push([]); for (let x = 0; x < w; x++) c[y].push({ x, y, walls: [1, 1, 1, 1], vis: false }); }
  const stack = [c[h - 1][0]]; c[h - 1][0].vis = true;
  const D = [[0, -1, 0, 2], [1, 0, 1, 3], [0, 1, 2, 0], [-1, 0, 3, 1]];
  while (stack.length) {
    const cur = stack[stack.length - 1]; const opts = [];
    for (const [dx, dy, wi, oi] of D) {
      const nx = cur.x + dx, ny = cur.y + dy;
      if (nx >= 0 && ny >= 0 && nx < w && ny < h && !c[ny][nx].vis) opts.push([c[ny][nx], wi, oi]);
    }
    if (!opts.length) { stack.pop(); continue; }
    const [nxt, wi, oi] = opts[Math.floor(rng() * opts.length)];
    cur.walls[wi] = 0; nxt.walls[oi] = 0; nxt.vis = true; stack.push(nxt);
  }
  let extra = Math.floor((w * h) / 14);
  while (extra-- > 0) {
    const x = 1 + Math.floor(rng() * (w - 2)), y = 1 + Math.floor(rng() * (h - 2));
    const d = D[Math.floor(rng() * 4)]; const nx = x + d[0], ny = y + d[1];
    if (nx >= 0 && ny >= 0 && nx < w && ny < h) { c[y][x].walls[d[2]] = 0; c[ny][nx].walls[d[3]] = 0; }
  }
  return c;
}

function bfsDist(cells, w, h, sx, sy) {
  const D = [[0, -1, 0], [1, 0, 1], [0, 1, 2], [-1, 0, 3]];
  const dist = new Map([[sx + "," + sy, 0]]); const q = [[sx, sy]];
  while (q.length) {
    const [x, y] = q.shift();
    for (const [dx, dy, wi] of D) {
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= w || ny >= h || cells[y][x].walls[wi]) continue;
      if (!dist.has(nx + "," + ny)) { dist.set(nx + "," + ny, dist.get(x + "," + y) + 1); q.push([nx, ny]); }
    }
  }
  return dist;
}

function selfTest() {
  let pass = 0, fail = 0;
  const check = (name, ok) => { console.log((ok ? "PASS" : "FAIL") + "  " + name); ok ? pass++ : fail++; };

  for (let lv = 0; lv < LEVELS.length; lv++) {
    const L = LEVELS[lv];
    for (const seed of [20261213 + lv * 977, 7, 123456]) {
      const cells = genMaze(L.w, L.h, mulberry32(seed));
      const dist = bfsDist(cells, L.w, L.h, 0, L.h - 1);
      check(`L${lv + 1} ${L.name} seed ${seed}: all ${L.w * L.h} cells reachable`, dist.size === L.w * L.h);
      const farthest = Math.max(...dist.values());
      check(`L${lv + 1} seed ${seed}: portal distance ${farthest} >= ${L.w}`, farthest >= L.w);
      // wall symmetry: my east wall == neighbour's west wall, etc.
      let sym = true;
      for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) {
        if (x < L.w - 1 && cells[y][x].walls[1] !== cells[y][x + 1].walls[3]) sym = false;
        if (y < L.h - 1 && cells[y][x].walls[2] !== cells[y + 1][x].walls[0]) sym = false;
      }
      check(`L${lv + 1} seed ${seed}: walls symmetric`, sym);
    }
  }
  check("gate period is 12 steps", GATE_PERIOD === 12);
  check("3 levels, increasing size", LEVELS.length === 3 && LEVELS[0].w < LEVELS[1].w && LEVELS[1].w < LEVELS[2].w);
  check("deterministic: same seed, same maze",
    JSON.stringify(genMaze(11, 8, mulberry32(99))) === JSON.stringify(genMaze(11, 8, mulberry32(99))));

  const htmlPath = join(ROOT, "game", "index.html");
  check("game/index.html exists", existsSync(htmlPath));
  const html = existsSync(htmlPath) ? readFileSync(htmlPath, "utf8") : "";
  for (const needle of ["SUNSPIRE HEDGE", "SUN-KEYS", "SUN GATES TURN EVERY 12 STEPS", "Thorn Sprite",
    "PORTAL LOCKED", "GARDEN CHART", "LEGEND", "START EXPLORING", "NEXT GARDEN", "ArrowUp", "KeyW", "dpad"]) {
    check(`index.html contains "${needle}"`, html.includes(needle));
  }
  check("index.html is self-contained (no http/https asset loads)", !/(src|href)\s*=\s*"https?:/i.test(html));
  for (const f of ["README.md", "LICENSE", "dossier.md"]) check(f + " exists", existsSync(join(ROOT, f)));
  for (let i = 1; i <= 4; i++) check(`screenshots/shot-${i}.png exists`, existsSync(join(ROOT, "screenshots", `shot-${i}.png`)));

  console.log(`\nSELF-TEST: ${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
}

if (!process.argv.includes("--serve") && !process.argv.includes("--port")) {
  selfTest();
} else {
  const portArg = process.argv.indexOf("--port");
  const port = portArg >= 0 ? Number(process.argv[portArg + 1]) : 8080;
  const server = createServer((req, res) => {
    const url = (req.url || "/").split("?")[0].split("#")[0];
    const rel = url === "/" ? "game/index.html" : url.replace(/^\//, "");
    const file = join(ROOT, rel);
    if (!file.startsWith(ROOT) || !existsSync(file)) { res.writeHead(404); res.end("not found"); return; }
    const type = file.endsWith(".html") ? "text/html" : file.endsWith(".png") ? "image/png" : "text/plain";
    res.writeHead(200, { "Content-Type": type + "; charset=utf-8" });
    res.end(readFileSync(file));
  });
  server.listen(port, () => console.log(`SUNSPIRE HEDGE at http://localhost:${port}/  (Ctrl+C to stop)`));
}
