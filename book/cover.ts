import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { mkdirSync, writeFileSync } from "node:fs";
import QRCode from "qrcode";
import { chromium } from "playwright";
import { BLEED, coverSizeIn, spineTextAllowed, spineWidthIn, TRIM } from "./kdp";
import { BRAND, QR_URL, SUBTITLE, TITLE, asset, printCss } from "./layout";
import { allPages } from "./sections";

/** Colori dell'illustrazione: carta, inchiostro, pennellata gialla. */
const PAPER = "#fdf5e2";
const INKC = "#2b2622";
const YELLOW = "#f2c94c";

export async function coverHtml(pages: number): Promise<string> {
  const { w, h } = coverSizeIn(pages);
  const spine = spineWidthIn(pages);
  const qr = await QRCode.toString(QR_URL, { type: "svg", margin: 1, errorCorrectionLevel: "M" });
  const panel = TRIM.w + BLEED;
  const frame = (left: number) => `<div class="cframe" style="left:${left}in"></div>`;
  const css = `${printCss()}
  @page { size: ${w}in ${h}in; margin: 0; }
  .cover { width: ${w}in; height: ${h}in; background: ${PAPER}; color: ${INKC}; position: relative; overflow: hidden; }
  .back, .front, .spine { position: absolute; top: 0; height: ${h}in; }
  .cframe { position: absolute; top: ${BLEED + 0.38}in; width: ${TRIM.w - 0.76}in; height: ${TRIM.h - 0.76}in; border: 1.3pt solid ${INKC}; border-radius: 0.25in; }
  .back { left: 0; width: ${panel}in; padding: 0.95in 0.75in 0.6in ${BLEED + 0.75}in; }
  .spine { left: ${panel}in; width: ${spine}in; display: flex; align-items: center; justify-content: center; }
  .front { left: ${panel + spine}in; width: ${panel}in; padding: ${BLEED + 0.55}in ${BLEED + 0.6}in 0.6in 0.6in; display: flex; flex-direction: column; align-items: center; text-align: center; }
  .spine-text { writing-mode: vertical-rl; font-family: "Hand"; font-weight: 700; font-size: ${Math.min(15, spine * 72 * 0.62)}pt; white-space: nowrap; line-height: 1; }
  .front img { width: 5.4in; }
  .sub { font-family: "Hand"; font-weight: 600; font-size: 24pt; margin-top: 0.05in; }
  .brand { font-family: "Sans"; font-weight: 700; letter-spacing: 0.35em; font-size: 10pt; margin-top: 0.12in; }
  .back h2 { font-size: 30pt; background-size: 3.6in 8pt; padding-bottom: 8pt; color: ${INKC}; }
  .back p { font-size: 11pt; line-height: 1.5; }
  .back ul { font-size: 10.5pt; line-height: 1.6; padding-left: 1.1em; margin: 0.1in 0; }
  .back li::marker { color: ${YELLOW}; }
  .qr { position: absolute; left: ${BLEED + 0.75}in; bottom: 0.85in; display: flex; gap: 0.15in; align-items: center; font-size: 9pt; }
  .qr div:first-child { width: 0.95in; height: 0.95in; background: #fff; padding: 2pt; }
  .barcode { position: absolute; right: 0.75in; bottom: 0.8in; width: 2in; height: 1.2in; background: #fff; }`;
  const body = `<div class="cover">
    ${frame(BLEED + 0.38)}
    ${frame(panel + spine + 0.38)}
    <div class="back">
      <div class="brand" style="margin-top:0">${BRAND.toUpperCase()}</div>
      <h2>Ogni cotta merita di essere ricordata</h2>
      <p>Cosa hai messo nel mosto, a che temperatura ha fermentato, com'era nel bicchiere. ${TITLE} è il quaderno per chi fa birra all-grain e vuole ripetere le cotte riuscite e capire quelle sbagliate.</p>
      <ul>
        <li>30 schede di cotta su due pagine: ricetta, giornata di cotta, fermentazione, imbottigliamento e assaggio</li>
        <li>Prontuario: formule, priming, correzione della densità, pH, malti, lieviti</li>
        <li>Guida a 47 stili con densità, alcol, amaro, colore e carbonazione</li>
        <li>App gratuita con calcolatori, guida completa agli stili e abbinamenti</li>
        <li>6 ricette Luppol pronte da brassare</li>
      </ul>
      <div class="qr"><div>${qr}</div><div>App gratuita con i calcolatori<br><b>${QR_URL.replace("https://", "")}</b></div></div>
      <div class="barcode"></div>
    </div>
    <div class="spine">${spineTextAllowed(pages) ? `<span class="spine-text">${TITLE} · ${BRAND}</span>` : ""}</div>
    <div class="front">
      <img src="${asset("copertina-diario.png")}" alt="${TITLE}">
      <div class="sub">${SUBTITLE}</div>
      <div class="brand">${BRAND.toUpperCase()}</div>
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
