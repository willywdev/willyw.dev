import sharp from "sharp";
import pngToIco from "png-to-ico";
import { writeFile } from "node:fs/promises";

// run: npm i --no-save sharp png-to-ico && node scripts/gen-favicons.mjs
const BG = "#0f1114";
const AMBER = "#f2a93b";
// Höhenlinien um einen Gipfel, wie die Karte auf der Startseite
const W = `<g fill="none" stroke="${AMBER}" stroke-width="2" stroke-linejoin="round"><path d="M15 4.8 C21.5 4.3 27.6 8.4 27.1 15.2 C26.6 21.6 22.6 27.4 15.6 26.9 C9.6 26.5 4.4 22.8 4.9 16 C5.4 10.2 9.2 5.2 15 4.8Z" opacity=".5"/><path d="M17.2 9 C20.8 9 23.1 11.6 22.6 14.8 C22.1 18.2 19.4 19.9 16.2 19.4 C13.2 18.9 11.6 16.6 12.1 13.6 C12.6 10.7 14.6 9 17.2 9Z"/></g><circle cx="17.2" cy="14.3" r="1.9" fill="${AMBER}"/>`;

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
