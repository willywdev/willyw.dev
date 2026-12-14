import { chromium } from "playwright";
import { readFile } from "node:fs/promises";

// run: npm i --no-save playwright && npx playwright install chromium && node scripts/gen-og.mjs
// Rendert public/og.png (1200×630) im Look der Startseite: Graphit, Höhenkarte mit Avatar als Markierung.
// Die Höhenlinien kommen aus src/data/maps/hero.json (scripts/gen-maps.mjs).

const dataUri = async (path, type) => `data:${type};base64,${(await readFile(path)).toString("base64")}`;

const geist = await dataUri("node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2", "font/woff2");
const geistMono = await dataUri("node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2", "font/woff2");
const caveat = await dataUri("node_modules/@fontsource/caveat/files/caveat-latin-500-normal.woff2", "font/woff2");
const avatar = await dataUri("src/assets/avatar.png", "image/png");
const relief = JSON.parse(await readFile("src/data/maps/hero.json", "utf-8"));

const contours = relief
  .map((c) => `<path d="${c.d}" fill="none" stroke="${c.index ? "#525b66" : "#353b43"}" stroke-width="${c.index ? 1.3 : 0.9}"/>`)
  .join("");
const grid = [150, 300, 450].map((x) => `<line x1="${x}" y1="0" x2="${x}" y2="480"/>`).join("")
  + [160, 320].map((y) => `<line x1="0" y1="${y}" x2="600" y2="${y}"/>`).join("");

const html = `<!doctype html>
<html><head><style>
  @font-face { font-family: Geist; src: url(${geist}) format("woff2"); font-weight: 100 900; }
  @font-face { font-family: GeistMono; src: url(${geistMono}) format("woff2"); font-weight: 100 900; }
  @font-face { font-family: Caveat; src: url(${caveat}) format("woff2"); font-weight: 500; }
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; background: #0f1114; color: #ecebe6; font-family: Geist; overflow: hidden;
    display: grid; grid-template-columns: 1fr 520px; gap: 56px; padding: 64px 72px; align-items: center; }
  .mono { font-family: GeistMono; }
  .kicker { font-size: 19px; white-space: nowrap; color: #8a9098; }
  h1 { margin-top: 28px; font-size: 92px; font-weight: 500; letter-spacing: -0.035em; line-height: 1.02; }
  .sub { margin-top: 28px; font-size: 26px; line-height: 1.45; color: #a9adb3; }
  .brand { margin-top: 44px; display: flex; align-items: center; gap: 14px; font-size: 26px; font-weight: 500; }
  .sheet { position: relative; background: #15181c; border: 1px solid rgba(236,235,230,.17); border-radius: 4px; padding: 26px; }
  .map { position: relative; border: 1px solid rgba(236,235,230,.17); overflow: hidden; }
  .map > svg { display: block; width: 100%; height: auto; }
  .pin { display: block; width: 16px; height: 10px; margin-top: -1px; }
  .marker { position: absolute; left: 63.33%; top: 43.75%; transform: translate(-50%, -100%); display: flex; flex-direction: column; align-items: center; }
  .marker img { width: 76px; height: 76px; border-radius: 50%; object-fit: cover; border: 3px solid #15181c; box-shadow: 0 0 0 2px #f2a93b; }
  .me { position: absolute; left: 73%; top: 5%; font-family: Caveat; font-size: 32px; color: #a9adb3; transform: rotate(-4deg); }
  .block { margin-top: 18px; display: grid; grid-template-columns: repeat(3, 1fr); border: 1px solid rgba(236,235,230,.17); font-size: 15px; }
  .block div { padding: 8px 12px; }
  .block div + div { border-left: 1px solid rgba(236,235,230,.17); }
  .block span { display: block; color: #8a9098; }
</style></head>
<body>
  <div>
    <p class="kicker mono">Technical Lead · JavaScript · Geoinformatik</p>
    <h1>Wilhelm<br>Werwein</h1>
    <p class="sub">Web-Software für Karten und Geodaten,<br>die auch nach Jahren noch sauber läuft.</p>
    <p class="brand mono">
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none" stroke="#f2a93b" stroke-width="2" stroke-linejoin="round"><path d="M15 4.8 C21.5 4.3 27.6 8.4 27.1 15.2 C26.6 21.6 22.6 27.4 15.6 26.9 C9.6 26.5 4.4 22.8 4.9 16 C5.4 10.2 9.2 5.2 15 4.8Z" opacity=".55"/><path d="M17.2 9 C20.8 9 23.1 11.6 22.6 14.8 C22.1 18.2 19.4 19.9 16.2 19.4 C13.2 18.9 11.6 16.6 12.1 13.6 C12.6 10.7 14.6 9 17.2 9Z"/><circle cx="17.2" cy="14.3" r="1.9" fill="#f2a93b" stroke="none"/></svg>
      willyw.dev
    </p>
  </div>
  <div class="sheet">
    <div class="map">
      <svg viewBox="0 0 600 480">
        <g stroke="rgba(236,235,230,.08)" stroke-dasharray="2 4">${grid}</g>
        ${contours}
        <path d="M-10 398 C 70 382 110 318 190 322 S 318 428 420 404 S 548 318 612 338" fill="none" stroke="#6fa3c7" stroke-width="2.4" stroke-linecap="round" opacity=".75"/>
        <path d="M64 446 C 140 436 150 378 214 362 S 318 330 362 262" fill="none" stroke="#f2a93b" stroke-width="2.2" stroke-dasharray="5 6" stroke-linecap="round"/>
        <circle cx="64" cy="446" r="5" fill="#15181c" stroke="#f2a93b" stroke-width="2"/>
        <circle cx="214" cy="362" r="4" fill="#f2a93b"/>
      </svg>
      <div class="marker">
        <img src="${avatar}" alt="">
        <svg class="pin" viewBox="0 0 14 9"><path d="M0 0h14L7 9z" fill="#f2a93b"/></svg>
      </div>
      <p class="me">das bin ich</p>
    </div>
    <div class="block mono">
      <div><span>Maßstab</span>1 : 1</div>
      <div><span>Blatt</span>WW-01</div>
      <div><span>Ort</span>Deutschland</div>
    </div>
  </div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html, { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: "public/og.png" });
await browser.close();
console.log("og image generated");
