import { fmtIt } from "../../shared/formulas";
import { styles } from "../../shared/data";
import type { Range, StyleEntry } from "../../shared/types";
import { esc, page } from "../layout";

const r = (x: Range | undefined, d: number) => (x ? `${fmtIt(x[0], d)}–${fmtIt(x[1], d)}` : "—");

function styleBlock(s: StyleEntry): string {
  return `<div class="quarter"><div class="kicker">${esc(s.ferm)} · ${esc(s.origin)}</div><h3 style="font-size:12.5pt;margin:1pt 0 2pt">${esc(s.name)}</h3>
    <div class="stats">
      <div><b>OG</b>${r(s.og, 3)}</div><div><b>FG</b>${r(s.fg, 3)}</div><div><b>Alcol %</b>${r(s.abv, 1)}</div>
      <div><b>IBU</b>${r(s.ibu, 0)}</div><div><b>EBC</b>${r(s.ebc, 0)}</div><div><b>CO<sub>2</sub> vol</b>${r(s.co2, 1)}</div>
    </div>
    <p class="small" style="margin:0"><b>Aspetto.</b> ${esc(s.look)} <b>Aroma.</b> ${esc(s.aroma)} <b>Gusto.</b> ${esc(s.taste)}</p>
    ${s.story ? `<p class="small muted" style="margin:3pt 0 0;font-size:7.8pt;line-height:1.3">${esc(s.story)}</p>` : ""}</div>`;
}

function comeLeggere(): string {
  return page(`<a id="stili"></a><h2>Come leggere la guida</h2>
    <p>Per ogni stile trovi gli intervalli tipici dei valori che misuri e calcoli durante la cotta, più una descrizione di come dovrebbe essere la birra nel bicchiere. Sono valori indicativi, ispirati alle linee guida internazionali: servono a progettare una ricetta e a capire se la tua birra è «in stile», non a giudicare se è buona.</p>
    <table style="font-size:10pt"><tbody>
      <tr><th style="width:1.1in">OG</th><td>Densità iniziale, prima della fermentazione: dice quanto zucchero c'è nel mosto e quindi quanto sarà forte la birra.</td></tr>
      <tr><th>FG</th><td>Densità finale, a fermentazione finita: più è alta, più la birra resta dolce e corposa.</td></tr>
      <tr><th>Alcol %</th><td>Grado alcolico in volume, calcolato da OG e FG con la formula del prontuario.</td></tr>
      <tr><th>IBU</th><td>Unità di amaro: sotto 20 la birra è poco amara, sopra 50 l'amaro è protagonista.</td></tr>
      <tr><th>EBC</th><td>Colore: 4–8 paglierino, 10–20 dorato e ambrato chiaro, 20–40 ambrato e ramato, 40–80 marrone, oltre 80 nero.</td></tr>
      <tr><th>CO<sub>2</sub> vol</th><td>Volumi di anidride carbonica: le bollicine. Usali con la tabella del priming.</td></tr>
    </tbody></table>
    <h3>Come usarla</h3>
    <p><b>Prima della cotta</b>, controlla che la ricetta cada dentro gli intervalli dello stile che vuoi fare: se la densità o l'amaro sono fuori, correggi malti e luppoli. <b>Dopo l'assaggio</b>, confronta le tue crocette del riquadro Assaggio con la descrizione dello stile: aspetto, aroma e gusto ti dicono dove sei arrivato e cosa manca.</p>
    <h3>Alta, bassa e spontanea</h3>
    <p>Sopra il nome di ogni stile trovi il tipo di fermentazione e l'origine. Le <b>ale</b> (alta fermentazione) usano lieviti che lavorano tra 16 e 24 °C e danno birre più fruttate; le <b>lager</b> (bassa fermentazione) fermentano al freddo, tra 9 e 13 °C, e danno birre più pulite e nette, ma chiedono il controllo della temperatura e una maturazione lunga. Gli stili a fermentazione <b>spontanea o acida</b> usano batteri e lieviti selvaggi: sono i più difficili da fare in casa senza contaminare l'attrezzatura.</p>
    <p><b>Nell'app</b> trovi la stessa guida con la ricerca e gli abbinamenti con il cibo per ogni stile: inquadra il QR all'inizio del diario.</p>`, { full: true });
}

export function stili(): string[] {
  const list = [...styles].sort((a, b) => a.name.localeCompare(b.name, "it"));
  const pages: string[] = [comeLeggere()];
  for (let i = 0; i < list.length; i += 4) pages.push(page(list.slice(i, i + 4).map(styleBlock).join("")));
  return pages;
}
