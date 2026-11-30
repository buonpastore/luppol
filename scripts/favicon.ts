// Genera l'icona del sito dal luppolo del libro (stesso disegno, un solo file sorgente).
import { writeFileSync } from "node:fs";
import { hopSvg } from "../shared/hop";

const svg = hopSvg(64, "#1d3527", "#f6f1e4", "px")
  .replace('viewBox="0 0 200 260"', 'viewBox="-30 -10 260 280"')
  .replace(/width="[^"]+" height="[^"]+"/, 'width="64" height="64"')
  .replace(">", '><rect x="-30" y="-10" width="260" height="280" rx="48" style="fill:#f6f1e4"/>');
writeFileSync("app/public/favicon.svg", svg);
