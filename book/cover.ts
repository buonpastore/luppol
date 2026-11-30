import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { mkdirSync, writeFileSync } from "node:fs";
import QRCode from "qrcode";
import { chromium } from "playwright";
import { BLEED, coverSizeIn, spineTextAllowed, spineWidthIn, TRIM } from "./kdp";
import { BRAND, QR_URL, SUBTITLE, TITLE, printCss } from "./layout";
import { allPages } from "./sections";
import { hopSvg } from "../shared/hop";

const INK = "#1d3527";
const CREAM = "#f3ecd9";
const HOP = "#9cbf6e"; // verde luppolo per i dettagli

export async function coverHtml(pages: number): Promise<string> {
  const { w, h } = coverSizeIn(pages);
  const spine = spineWidthIn(pages);
  const qr = await QRCode.toString(QR_URL, { type: "svg", margin: 1, errorCorrectionLevel: "M" });
  const panel = TRIM.w + BLEED;
  const css = `${printCss()}
  @page { size: ${w}in ${h}in; margin: 0; }
  .cover { width: ${w}in; height: ${h}in; background: ${INK}; color: ${CREAM}; position: relative; overflow: hidden; }
  .back, .front, .spine { position: absolute; top: 0; height: ${h}in; }
  .back { left: 0; width: ${panel}in; padding: 0.75in 0.6in 0.6in 0.75in; }
  .spine { left: ${panel}in; width: ${spine}in; display: flex; align-items: center; justify-content: center; border-left: 0.5pt solid rgba(243,236,217,.15); border-right: 0.5pt solid rgba(243,236,217,.15); }
  .front { left: ${panel + spine}in; width: ${panel}in; padding: 0.85in 0.75in 0.7in 0.6in; display: flex; flex-direction: column; }
  .spine-text { writing-mode: vertical-rl; font-family: "Serif"; font-weight: 700; font-size: ${Math.min(12, spine * 72 * 0.55)}pt; white-space: nowrap; letter-spacing: 0.04em; }
  .cover h1 { font-size: 44pt; color: ${CREAM}; margin: 0.12in 0 0.05in; }
  .brand { font-family: "Sans"; font-weight: 700; letter-spacing: 0.35em; font-size: 11pt; color: ${HOP}; }
  .sub { font-size: 16pt; font-family: "Serif"; font-weight: 600; opacity: .9; }
  .front .hop { margin: auto; }
  .bullets { font-size: 10.5pt; letter-spacing: .04em; color: ${HOP}; font-weight: 600; text-align: center; }
  .back p { font-size: 11pt; line-height: 1.45; color: ${CREAM}; }
  .back ul { font-size: 10.5pt; line-height: 1.6; padding-left: 1.1em; }
  .qr { position: absolute; left: 0.75in; bottom: 0.7in; display: flex; gap: 0.15in; align-items: center; font-size: 9pt; }
  .qr div:first-child { width: 0.95in; height: 0.95in; background: #fff; padding: 2pt; }
  .barcode { position: absolute; right: 0.6in; bottom: 0.6in; width: 2in; height: 1.2in; background: #fff; }`;
  const body = `<div class="cover">
    <div class="back">
      <div class="brand">${BRAND.toUpperCase()}</div>
      <h2 style="color:${CREAM};border-color:${HOP};font-size:20pt;margin-top:0.15in">Ogni cotta merita di essere ricordata</h2>
      <p>Cosa hai messo nel mosto, a che temperatura ha fermentato, com'era nel bicchiere. ${TITLE} è il quaderno per chi fa birra all-grain e vuole ripetere le cotte riuscite, capire quelle sbagliate e annotare ogni birra assaggiata.</p>
      <ul>
        <li>40 schede di cotta su due pagine: ricetta, giornata di cotta, fermentazione, imbottigliamento e assaggio</li>
        <li>40 schede di degustazione, per le tue birre e per quelle che assaggi in giro</li>
        <li>Prontuario: formule, priming, correzione della densità, pH, malti, lieviti</li>
        <li>Guida a 47 stili con densità, alcol, amaro, colore e carbonazione</li>
        <li>Birra a tavola: abbinamenti per ogni portata</li>
        <li>10 ricette Luppol pronte da brassare</li>
      </ul>
      <div class="qr"><div>${qr}</div><div>App gratuita con i calcolatori<br><b>${QR_URL.replace("https://", "")}</b></div></div>
      <div class="barcode"></div>
    </div>
    <div class="spine">${spineTextAllowed(pages) ? `<span class="spine-text">${TITLE.toUpperCase()} · ${BRAND}</span>` : ""}</div>
    <div class="front">
      <div class="brand">${BRAND.toUpperCase()}</div>
      <h1>${TITLE}</h1>
      <div class="sub">${SUBTITLE}</div>
      <div class="hop">${hopSvg(3.2, CREAM, INK)}</div>
      <div class="bullets">40 COTTE · 40 DEGUSTAZIONI · 47 STILI · 10 RICETTE</div>
    </div>
  </div>`;
  return `<!doctype html><html lang="it"><head><meta charset="utf-8"><style>${css}</style></head><body>${body}</body></html>`;
}

export async function buildCover(pages: number, outDir = "out"): Promise<string> {
  mkdirSync(outDir, { recursive: true });
  const html = join(outDir, "copertina.html");
  const pdf = join(outDir, "copertina.pdf");
  writeFileSync(html, await coverHtml(pages));
  const { w, h } = coverSizeIn(pages);
  const browser = await chromium.launch();
  try {
    const tab = await browser.newPage();
    await tab.goto(pathToFileURL(join(process.cwd(), html)).href);
    await tab.evaluate(() => document.fonts.ready);
    await tab.pdf({ path: pdf, width: `${w}in`, height: `${h}in`, printBackground: true, preferCSSPageSize: true });
  } finally {
    await browser.close();
  }
  return pdf;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const pages = (await allPages()).length;
  console.log(`Copertina: ${await buildCover(pages)} (${pages} pagine, dorso ${spineWidthIn(pages).toFixed(3)} in)`);
}
