import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";

export const QR_URL = "https://luppol.it/diario";
export const BRAND = "Luppol";
export const TITLE = "Diario di cotta";
export const SUBTITLE = "Il quaderno dell'homebrewer";

export const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export interface PageOpts {
  /** Testo nel piè di pagina, accanto al numero. */
  footer?: string;
  /** Senza numero di pagina (frontespizio, colophon). */
  noFolio?: boolean;
  cls?: string;
  /** Pagina di testo che deve risultare piena (controllata dai test). */
  full?: boolean;
}

/** Una pagina fisica del libro. Il numero viene inserito da allPages() al posto di {{FOLIO}}. */
export function page(content: string, opts: PageOpts = {}): string {
  const foot = opts.noFolio
    ? ""
    : `<footer>${opts.footer ? `<span class="quote">${opts.footer}</span>` : ""}<span class="folio">{{FOLIO}}</span></footer>`;
  return `<section class="page ${opts.cls ?? ""}${opts.full ? " must-fill prose" : ""}"><div class="body">${content}</div>${foot}</section>`;
}

/** Riga da compilare a mano: etichetta + linea. */
export const field = (label: string, width = "auto") =>
  `<span class="field" style="flex:${width === "auto" ? "1" : `0 0 ${width}`}"><em>${label}</em><i></i></span>`;
export const row = (...fields: string[]) => `<div class="frow">${fields.join("")}</div>`;
/** Tabella vuota da compilare. */
export const blankTable = (heads: string[], rows: number, widths?: string[]) =>
  `<table class="blank"><thead><tr>${heads.map((h, i) => `<th${widths?.[i] ? ` style="width:${widths[i]}"` : ""}>${h}</th>`).join("")}</tr></thead><tbody>${
    `<tr>${heads.map(() => "<td></td>").join("")}</tr>`.repeat(rows)
  }</tbody></table>`;
/** Scala con crocetta: tre parole di riferimento sotto una linea con tacche. */
export const scale = (label: string, anchors: readonly string[]) =>
  `<div class="sc"><b>${label}</b><div><div class="track"></div><div class="anchors">${anchors.map((a) => `<span>${a}</span>`).join("")}</div></div></div>`;
export const checkbox = (label: string) => `<span class="cb"><i></i>${label}</span>`;
/** Cinque cerchi da colorare per il voto. */
export const stars = () => `<span class="stars">${"<i></i>".repeat(5)}</span>`;
export const lines = (n: number) => `<div class="lines">${"<div></div>".repeat(n)}</div>`;

const req = createRequire(import.meta.url);
const fontDir = (pkg: string) => join(dirname(req.resolve(`${pkg}/package.json`)), "files");
const font = (family: string, pkg: string, file: string, weight: number, style = "normal") =>
  `@font-face{font-family:"${family}";src:url("${pathToFileURL(join(fontDir(pkg), file)).href}") format("woff2");font-weight:${weight};font-style:${style};}`;

/** Immagine della cartella assets/grafica, come indirizzo file:// per Chromium. */
export const asset = (name: string) => pathToFileURL(join(process.cwd(), "assets", "grafica", name)).href;

/** Pennellata grigia sotto i titoli (richiama la pennellata gialla della copertina). */
const BRUSH = `data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 10" preserveAspectRatio="none"><path d="M2 7 C 60 3, 160 2, 298 3 L 297 6 C 180 6, 80 8, 4 9 Z" fill="#9a9a9a"/></svg>')}`;

export function printCss(): string {
  return `
${font("Hand", "@fontsource/caveat", "caveat-latin-600-normal.woff2", 600)}
${font("Hand", "@fontsource/caveat", "caveat-latin-700-normal.woff2", 700)}
${font("Serif", "@fontsource/source-serif-4", "source-serif-4-latin-600-normal.woff2", 600)}
${font("Serif", "@fontsource/source-serif-4", "source-serif-4-latin-700-normal.woff2", 700)}
${font("Sans", "@fontsource/source-sans-3", "source-sans-3-latin-400-normal.woff2", 400)}
${font("Sans", "@fontsource/source-sans-3", "source-sans-3-latin-400-italic.woff2", 400, "italic")}
${font("Sans", "@fontsource/source-sans-3", "source-sans-3-latin-600-normal.woff2", 600)}
${font("Sans", "@fontsource/source-sans-3", "source-sans-3-latin-700-normal.woff2", 700)}
@page { size: 7in 10in; margin: 0; }
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; background: #fff; color: #111; }
body { font-family: "Sans", sans-serif; font-size: 9.5pt; line-height: 1.35; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.page { width: 7in; height: 10in; padding: 0.5in 0.5in 0.45in 0.625in; position: relative; overflow: hidden;
  break-after: page; page-break-after: always; display: flex; flex-direction: column; }
.page:nth-child(even) { padding-left: 0.5in; padding-right: 0.625in; }
.body { flex: 1; min-height: 0; overflow: hidden; display: flex; flex-direction: column; }
footer { height: 0.22in; display: flex; align-items: flex-end; justify-content: space-between; gap: 0.2in; font-size: 7.5pt; color: #444; }
footer .quote { font-style: italic; flex: 1; line-height: 1.25; }
footer .folio { font-weight: 600; margin-left: auto; }
.page:nth-child(even) footer { flex-direction: row-reverse; }
.page:nth-child(even) footer .folio { margin-left: 0; margin-right: auto; }
h1, h2, h3 { font-family: "Serif", serif; font-weight: 700; margin: 0 0 0.08in; line-height: 1.15; }
h1 { font-size: 22pt; } h2 { font-family: "Hand", cursive; font-weight: 700; font-size: 21pt; line-height: 1.05; border-bottom: 0; padding-bottom: 6pt; margin-bottom: 0.12in; background: url("${BRUSH}") left bottom / 2.4in 6pt no-repeat; }
.hand { font-family: "Hand", cursive; font-weight: 700; }
.frame { position: absolute; inset: 0.32in; border: 1.1pt solid #333; border-radius: 0.22in; pointer-events: none; }
h3 { font-size: 11.5pt; margin-top: 0.06in; }
p { margin: 0 0 0.07in; }
.kicker { font-size: 7.5pt; letter-spacing: 0.12em; text-transform: uppercase; color: #555; font-weight: 600; }
.muted { color: #555; }
.small { font-size: 8pt; }
table { border-collapse: collapse; width: 100%; font-size: 8.5pt; }
th, td { border: 0.6pt solid #888; padding: 2.5pt 4pt; text-align: left; vertical-align: top; }
th { background: #eee; font-weight: 600; }
td.n, th.n { text-align: right; font-variant-numeric: tabular-nums; }
table.blank td { height: 0.24in; }
.frow { display: flex; gap: 0.12in; margin: 0 0 0.075in; }
.field { display: flex; align-items: flex-end; gap: 4pt; min-width: 0; }
.field em { font-style: normal; font-size: 7.5pt; font-weight: 600; color: #333; white-space: nowrap; }
.field i { flex: 1; border-bottom: 0.6pt solid #777; height: 0.2in; }
.lines div { border-bottom: 0.6pt solid #999; height: 0.25in; }
.box { border: 0.8pt solid #111; border-radius: 7pt; padding: 6pt 8pt; margin: 0 0 0.1in; }
.grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 0.15in; }
.half { flex: 1; min-height: 0; overflow: hidden; }
.quarter { flex: 1; min-height: 0; overflow: hidden; }
.quarter + .quarter { border-top: 0.6pt solid #bbb; padding-top: 0.08in; margin-top: 0.06in; }
.half + .half { border-top: 0.6pt solid #bbb; padding-top: 0.12in; margin-top: 0.08in; }
.stats { display: flex; gap: 0; margin: 3pt 0 6pt; border: 0.6pt solid #888; }
.stats div { flex: 1; padding: 2pt 4pt; border-right: 0.6pt solid #888; font-size: 8pt; }
.stats div:last-child { border-right: 0; }
.stats b { display: block; font-size: 6.5pt; letter-spacing: 0.06em; text-transform: uppercase; color: #555; }
.scale { letter-spacing: 1pt; font-size: 9pt; white-space: nowrap; }
.center { text-align: center; }
.scales { display: grid; grid-template-columns: 1fr 1fr; gap: 0.05in 0.25in; margin: 0.04in 0 0.08in; }
.sc { display: grid; grid-template-columns: 0.72in 1fr; align-items: end; gap: 6pt; }
.sc b { font-size: 8pt; font-weight: 600; padding-bottom: 9pt; }
.track { height: 9pt; border-bottom: 0.8pt solid #333; background: linear-gradient(#333,#333) 0 100%/0.8pt 6pt no-repeat, linear-gradient(#333,#333) 25% 100%/0.6pt 4pt no-repeat, linear-gradient(#333,#333) 50% 100%/0.8pt 6pt no-repeat, linear-gradient(#333,#333) 75% 100%/0.6pt 4pt no-repeat, linear-gradient(#333,#333) 100% 100%/0.8pt 6pt no-repeat; }
.anchors { display: flex; justify-content: space-between; font-size: 6.8pt; color: #444; margin-top: 1pt; }
.cb { display: inline-flex; align-items: center; gap: 3pt; margin-right: 10pt; font-size: 8.5pt; }
.cb i, .stars i { display: inline-block; width: 8pt; height: 8pt; border: 0.8pt solid #111; }
.stars i { border-radius: 50%; width: 10pt; height: 10pt; margin-right: 4pt; }
.prose .body { font-size: 10.5pt; line-height: 1.5; }
.prose h3 { font-size: 12pt; margin-top: 0.14in; }
.prose p { margin-bottom: 0.09in; }
.title-page .body { justify-content: center; align-items: center; text-align: center; }
`;
}
