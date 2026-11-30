// Salva come immagini alcune pagine di un HTML del libro, per controllarle a vista.
// Uso: node scripts/anteprime.mjs out/interno.html out/anteprime 1 4 49
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";

const [html, out, ...idx] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1400, height: 1000 }, deviceScaleFactor: 1 });
await p.goto(pathToFileURL(resolve(html)).href);
await p.evaluate(() => document.fonts.ready);
const pages = await p.$$(".page, .cover");
for (const i of idx) await pages[Number(i) - 1].screenshot({ path: `${out}/p${i}.png` });
await b.close();
