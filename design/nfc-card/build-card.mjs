// Builds the print files for the Rock Gold Trading NFC card.
//
//   npm install
//   npm run build                                   # QR → https://rockgoldtrading.com
//   npm run build -- https://your-final-domain.com  # QR → another URL
//
// Uses an installed Chrome/Edge (set CHROME_PATH to override).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import QRCode from "qrcode";
import puppeteer from "puppeteer-core";

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, "output");
fs.mkdirSync(out, { recursive: true });

const url = process.argv[2] ?? "https://rockgoldtrading.com";
const urlLabel =
  new URL(url).host.replace(/^www\./, "") + (new URL(url).pathname.replace(/\/$/, "") || "");

const chrome =
  process.env.CHROME_PATH ??
  [
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
  ].find((p) => fs.existsSync(p));
if (!chrome) throw new Error("No Chrome/Edge found. Set CHROME_PATH.");

// QR: error correction "Q" (25%) so small print defects or scuffs still scan.
const qr = await QRCode.toString(url, {
  type: "svg",
  errorCorrectionLevel: "Q",
  margin: 0,
  color: { dark: "#171717", light: "#ffffff" },
});
const html = fs
  .readFileSync(path.join(here, "card.html"), "utf8")
  .replaceAll("{{QR_SVG}}", qr.replace(/<\?xml[^>]*>/, ""))
  .replaceAll("{{URL_LABEL}}", urlLabel);
const built = path.join(here, "card.build.html");
fs.writeFileSync(built, html);

// CR80 card 3.375 × 2.125 in + 1/8 in bleed each side. Inches keep the page
// size on whole CSS pixels, so the PDF comes out at exactly 3.625 × 2.375 in.
const IN = 96; // CSS px per inch
const W = 3.625,
  H = 2.375,
  BLEED = 0.125,
  TRIM_W = 3.375,
  TRIM_H = 2.125,
  RADIUS = 0.125;
const browser = await puppeteer.launch({ executablePath: chrome, headless: true });
const page = await browser.newPage();

async function load(query = "") {
  await page.goto(pathToFileURL(built).href + query, { waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);
}

// 1) Vector print PDF: 2 pages (front, back), 3.625 × 2.375 in incl. bleed.
await load();
await page.pdf({
  path: path.join(out, "rock-gold-nfc-card-PRINT.pdf"),
  width: `${W}in`,
  height: `${H}in`,
  printBackground: true,
  pageRanges: "1-2",
});

// 2) 300 DPI PNGs with bleed (1088 × 713 px), and proofs with trim/safe guides.
const scale = 300 / 96;
await page.setViewport({ width: W * IN, height: H * IN * 2, deviceScaleFactor: scale });
for (const [query, suffix] of [
  ["", "300dpi-with-bleed"],
  ["?guides", "PROOF-guides"],
]) {
  await load(query);
  const cards = await page.$$(".card");
  await cards[0].screenshot({ path: path.join(out, `front-${suffix}.png`) });
  await cards[1].screenshot({ path: path.join(out, `back-${suffix}.png`) });
}
await browser.close();
fs.rmSync(built);

// 3) Presentation mockup (cards cropped to the trim line, rounded corners).
const K = 152; // on-screen px per inch for the mockup
const mock = `<!doctype html><html><body style="margin:0;background:#e9e7e1;font-family:sans-serif">
<div style="display:flex;gap:56px;padding:64px;align-items:center;justify-content:center">
${["front", "back"]
  .map(
    (
      s,
    ) => `<div style="width:${TRIM_W * K}px;height:${TRIM_H * K}px;border-radius:${RADIUS * K}px;overflow:hidden;
  box-shadow:0 24px 48px -16px rgba(0,0,0,.35),0 2px 6px rgba(0,0,0,.12);
  background:url('${pathToFileURL(path.join(out, `${s}-300dpi-with-bleed.png`)).href}') no-repeat;
  background-size:${W * K}px ${H * K}px;background-position:-${BLEED * K}px -${BLEED * K}px"></div>`,
  )
  .join("")}
</div></body></html>`;
const mockFile = path.join(out, "_mockup.html");
fs.writeFileSync(mockFile, mock);
const b2 = await puppeteer.launch({
  executablePath: chrome,
  headless: true,
  args: ["--allow-file-access-from-files"],
});
const p2 = await b2.newPage();
await p2.setViewport({
  width: Math.round(TRIM_W * K * 2 + 56 + 128),
  height: Math.round(TRIM_H * K + 128),
  deviceScaleFactor: 2,
});
await p2.goto(pathToFileURL(mockFile).href, { waitUntil: "networkidle0" });
await p2.screenshot({ path: path.join(out, "mockup-front-and-back.png") });
await b2.close();
fs.rmSync(mockFile);

console.log(`QR + label → ${url} (${urlLabel})`);
console.log(
  fs
    .readdirSync(out)
    .map((f) => "  output/" + f)
    .join("\n"),
);
