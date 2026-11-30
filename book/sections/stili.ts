import { fmtIt } from "../../shared/formulas";
import { styles } from "../../shared/data";
import type { Range, StyleEntry } from "../../shared/types";
import { esc, lines, page } from "../layout";

const r = (x: Range | undefined, d: number) => (x ? `${fmtIt(x[0], d)}–${fmtIt(x[1], d)}` : "—");

function styleBlock(s: StyleEntry): string {
  return `<div class="half"><div class="kicker">${esc(s.ferm)} · ${esc(s.origin)}</div><h3 style="font-size:14pt">${esc(s.name)}</h3>
    <div class="stats">
      <div><b>OG</b>${r(s.og, 3)}</div><div><b>FG</b>${r(s.fg, 3)}</div><div><b>Alcol %</b>${r(s.abv, 1)}</div>
      <div><b>IBU</b>${r(s.ibu, 0)}</div><div><b>EBC</b>${r(s.ebc, 0)}</div><div><b>CO<sub>2</sub> vol</b>${r(s.co2, 1)}</div>
    </div>
    <p><b>Aspetto.</b> ${esc(s.look)} <b>Aroma.</b> ${esc(s.aroma)} <b>Gusto.</b> ${esc(s.taste)}</p>
    ${s.story ? `<p class="small">${esc(s.story)}</p>` : ""}
    <div class="kicker" style="margin-top:0.1in">Note e assaggi</div>${lines(5)}</div>`;
}

export function stili(): string[] {
  const list = [...styles].sort((a, b) => a.name.localeCompare(b.name, "it"));
  const pages: string[] = [];
  for (let i = 0; i < list.length; i += 2) {
    const head = i === 0 ? `<a id="stili"></a><div class="kicker">Guida agli stili</div>` : "";
    pages.push(page(head + list.slice(i, i + 2).map(styleBlock).join("")));
  }
  return pages;
}
