import { contours } from "d3-contour";
import { line, curveBasisClosed } from "d3-shape";
import { writeFile } from "node:fs/promises";

// run: npm i --no-save d3-contour d3-shape && node scripts/gen-maps.mjs
// Erzeugt die Höhenlinien für die Karte im Hero und die Masterportal-Vorschau
// als Pfad-Liste in src/data/maps/. Die Komponenten setzen sie inline ein,
// damit CSS die einzelnen Linien animieren kann.

const STEP = 14;

function relief({ width, height, seed, hills: count, levels, peak }) {
  let s = seed;
  const rand = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32);
  const hills = Array.from({ length: count }, () => ({
    x: rand() * width,
    y: rand() * height,
    r: 60 + rand() * 170,
    h: (rand() > 0.3 ? 1 : -0.5) * (0.4 + rand() * 0.8),
  }));
  if (peak) hills.push({ ...peak, r: 95, h: 1.6 });

  const gw = Math.ceil(width / STEP) + 1;
  const gh = Math.ceil(height / STEP) + 1;
  const values = new Float64Array(gw * gh);
  for (let j = 0; j < gh; j++) {
    for (let i = 0; i < gw; i++) {
      const x = i * STEP;
      const y = j * STEP;
      let v = 0.1 * Math.sin(x / 90 + y / 140) * Math.cos(y / 110);
      for (const h of hills) v += h.h * Math.exp(-((x - h.x) ** 2 + (y - h.y) ** 2) / (2 * h.r * h.r));
      values[j * gw + i] = v;
    }
  }

  let min = Infinity;
  let max = -Infinity;
  for (const v of values) {
    if (v < min) min = v;
    if (v > max) max = v;
  }
  const thresholds = Array.from({ length: levels }, (_, k) => min + ((k + 1) * (max - min)) / (levels + 1));
  const toPath = line().curve(curveBasisClosed).digits(0);

  return contours()
    .size([gw, gh])
    .thresholds(thresholds)(values)
    .map((mp, idx) => ({
      d: mp.coordinates
        .flat()
        .filter((ring) => ring.length > 5)
        .map((ring) => toPath(ring.slice(0, -1).map(([x, y]) => [x * STEP, y * STEP])))
        .join(""),
      // jede vierte Linie kräftiger, wie Zähllinien auf echten Karten
      index: idx % 4 === 3,
    }))
    .filter((p) => p.d);
}

const maps = {
  hero: relief({ width: 600, height: 480, seed: 1130, hills: 9, levels: 12, peak: { x: 380, y: 210 } }),
  masterportal: relief({ width: 720, height: 360, seed: 4242, hills: 8, levels: 9 }),
};

for (const [name, paths] of Object.entries(maps)) {
  const json = JSON.stringify(paths);
  await writeFile(`src/data/maps/${name}.json`, json + "\n");
  console.log(`${name}.json: ${(json.length / 1024).toFixed(1)} KB`);
}
