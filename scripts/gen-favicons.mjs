import sharp from "sharp";
import pngToIco from "png-to-ico";
import { writeFile } from "node:fs/promises";

// run: npm i --no-save sharp png-to-ico && node scripts/gen-favicons.mjs
const BG = "#131417";
const W = `<path d="M6 11 L10 21 L16 13.5 L22 21 L26 11" fill="none" stroke="#3b82f6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;

// abgerundet für Browser-Tabs, randlos für Homescreen-Icons (iOS/Android runden selbst ab)
const rounded = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="${BG}"/>${W}</svg>`;
const square = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><rect width="32" height="32" fill="${BG}"/>${W}</svg>`;

const png = (svg, size) => sharp(Buffer.from(svg), { density: (72 * size) / 32 }).resize(size, size).png();

await writeFile("public/favicon.svg", rounded + "\n");
await png(rounded, 16).toFile("public/favicon-16.png");
await png(rounded, 32).toFile("public/favicon-32.png");
await png(square, 180).toFile("public/apple-touch-icon.png");
await png(square, 192).toFile("public/icon-192.png");
await png(square, 512).toFile("public/icon-512.png");
await writeFile(
  "public/favicon.ico",
  await pngToIco([await png(rounded, 32).toBuffer(), await png(rounded, 16).toBuffer()]),
);
console.log("favicons generated");
