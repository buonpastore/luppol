import { AROMAS, TASTING_SCALES } from "../../shared/tasting";
import { checkbox, field, lines, page, row, scale, stars } from "../layout";

export const DEGUSTAZIONI = 40;

/** Blocco di assaggio con le scale di BrewPastore (usato anche nelle schede di cotta). */
export const tastingScales = () => `<div class="scales">${TASTING_SCALES.map((s) => scale(s.label, s.anchors)).join("")}</div>`;
export const aromaRow = () =>
  `<div class="frow" style="align-items:flex-end"><em style="font-style:normal;font-size:7.5pt;font-weight:600;margin-right:6pt">Aroma</em>${AROMAS.map(checkbox).join("")}${field("Note")}</div>`;

function sheet(n: number) {
  return `<div class="half"><div class="kicker">Degustazione n° ${n}</div>
    ${row(field("Birra"), field("Stile", "1.6in"))}
    ${row(field("Birrificio / Cotta n°"), field("Data", "1.1in"), field("°C", "0.6in"))}
    <div class="frow" style="align-items:center"><em style="font-style:normal;font-size:7.5pt;font-weight:600;margin-right:6pt">Voto</em>${stars()}<span style="flex:1"></span>${field("Dove / con chi", "2.4in")}</div>
    ${tastingScales()}
    ${aromaRow()}
    ${row(field("Abbinamenti"))}
    <div class="kicker" style="margin-top:0.04in">Note generali</div>${lines(4)}</div>`;
}

export function degustazioni(): string[] {
  const pages: string[] = [];
  for (let n = 1; n <= DEGUSTAZIONI; n += 2) {
    const head = n === 1 ? '<a id="degustazioni"></a>' : "";
    pages.push(page(head + sheet(n) + sheet(n + 1)));
  }
  return pages;
}
