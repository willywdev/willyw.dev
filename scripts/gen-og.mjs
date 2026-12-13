import { chromium } from "playwright";
import { readFile } from "node:fs/promises";

// run: npm i --no-save playwright && npx playwright install chromium && node scripts/gen-og.mjs
// Rendert public/og.png (1200×630) mit echter Seitenschrift, Avatar und Höhenlinien.

const dataUri = async (path, type) => `data:${type};base64,${(await readFile(path)).toString("base64")}`;

const geist = await dataUri("node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2", "font/woff2");
const geistMono = await dataUri("node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2", "font/woff2");
const avatar = await dataUri("src/assets/avatar.png", "image/png");
const topo = await dataUri("public/topo.svg", "image/svg+xml");

const html = `<!doctype html>
<html><head><style>
  @font-face { font-family: Geist; src: url(${geist}) format("woff2"); font-weight: 100 900; }
  @font-face { font-family: GeistMono; src: url(${geistMono}) format("woff2"); font-weight: 100 900; }
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; background: #131417; font-family: Geist; color: #fff; position: relative; overflow: hidden; }
  .topo { position: absolute; inset: 0; background: url("${topo}") 70% 40% / 1500px auto no-repeat; opacity: .3;
    -webkit-mask-image: linear-gradient(100deg, transparent 25%, #000 75%); }
  .wrap { position: absolute; inset: 0; padding: 84px 90px; display: flex; flex-direction: column; }
  .top { display: flex; align-items: center; gap: 28px; }
  .avatar { width: 128px; height: 128px; border-radius: 50%; object-fit: cover;
    box-shadow: 0 0 0 3px rgba(251,146,60,.8), 0 0 0 11px rgba(251,146,60,.12); }
  .path { font-family: GeistMono; font-size: 26px; color: #8a8c94; }
  .path b { color: #3b82f6; font-weight: 400; }
  h1 { margin-top: 56px; font-size: 92px; font-weight: 800; letter-spacing: -0.03em; line-height: 1; }
  .role { margin-top: 20px; font-size: 34px; color: #bcbec5; }
  .bottom { margin-top: auto; display: flex; justify-content: space-between; align-items: center; font-family: GeistMono; font-size: 26px; }
  .domain { color: #fb923c; }
  .tags { color: #8a8c94; }
</style></head>
<body>
  <div class="topo"></div>
  <div class="wrap">
    <div class="top">
      <img class="avatar" src="${avatar}" alt="">
      <div class="path">/home/<b>Technical_Lead</b></div>
    </div>
    <h1>Wilhelm Werwein</h1>
    <p class="role">Technical Lead &amp; Senior JavaScript Engineer</p>
    <div class="bottom">
      <span class="domain">willyw.dev</span>
      <span class="tags">JavaScript · Vue · Geoinformatik</span>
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
