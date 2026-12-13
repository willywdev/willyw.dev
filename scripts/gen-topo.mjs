import { contours } from "d3-contour";
import { line, curveBasisClosed } from "d3-shape";
import { writeFile } from "node:fs/promises";

// run: npm i --no-save d3-contour d3-shape && node scripts/gen-topo.mjs
// Erzeugt public/topo.svg: ein fiktives Höhenlinien-Relief als Hintergrund.

const W = 1600;
const H = 900;
const STEP = 12; // Rasterweite in px
const gw = Math.ceil(W / STEP) + 1;
const gh = Math.ceil(H / STEP) + 1;

// deterministischer Zufall, damit das Bild bei jedem Lauf gleich aussieht
let seed = 20221130;
const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);

const hills = Array.from({ length: 16 }, () => ({
  x: rand() * W,
  y: rand() * H,
  r: 110 + rand() * 260,
  h: (rand() > 0.25 ? 1 : -0.6) * (0.5 + rand()),
}));

const values = new Float64Array(gw * gh);
for (let j = 0; j < gh; j++) {
  for (let i = 0; i < gw; i++) {
    const x = i * STEP;
    const y = j * STEP;
    let v = 0;
    for (const h of hills) {
      const d2 = (x - h.x) ** 2 + (y - h.y) ** 2;
      v += h.h * Math.exp(-d2 / (2 * h.r * h.r));
    }
    // leichte Wellen, damit die Linien nicht zu glatt wirken
    v += 0.12 * Math.sin(x / 140 + y / 210) * Math.cos(y / 170) + 0.07 * Math.cos(x / 75 - y / 95);
    values[j * gw + i] = v;
  }
}

let min = Infinity;
let max = -Infinity;
for (const v of values) {
  if (v < min) min = v;
  if (v > max) max = v;
}
const LEVELS = 20;
const thresholds = Array.from({ length: LEVELS }, (_, k) => min + ((k + 1) * (max - min)) / (LEVELS + 1));

const toPath = line().curve(curveBasisClosed).digits(0);
const round = (n) => n * STEP;

const paths = contours().size([gw, gh]).thresholds(thresholds)(values).map((mp, idx) => {
  const d = mp.coordinates
    .flatMap((polygon) => polygon)
    .filter((ring) => ring.length > 6)
    .map((ring) => toPath(ring.slice(0, -1).map(([x, y]) => [round(x), round(y)])))
    .join("");
  // jede fünfte Linie etwas kräftiger, wie Zähllinien auf echten Karten
  const index = idx % 5 === 4;
  return `<path d="${d}" stroke-width="${index ? 1.4 : 0.8}" opacity="${index ? 1 : 0.6}"/>`;
});

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="#c9ccd4">${paths.join("")}</g></svg>`;

await writeFile("public/topo.svg", svg);
console.log(`topo.svg: ${(svg.length / 1024).toFixed(1)} KB`);
