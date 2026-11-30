import { pairings, styles } from "../../shared/data";
import type { Course, Pairing } from "../../shared/types";
import { esc, page } from "../layout";

const COURSES: [Course, string][] = [["antipasto", "Antipasti"], ["primo", "Primi"], ["secondo", "Secondi"], ["dolce", "Dolci"]];

const family = (p: Pairing) => `<div class="half"><h3>${esc(p.family)}</h3><p class="small muted">${esc(p.intro)}</p>
  <table><tbody>${COURSES.flatMap(([c, label]) => p.dishes[c].map((d, i) =>
    `<tr>${i === 0 ? `<th rowspan="${p.dishes[c].length}" style="width:0.75in">${label}</th>` : ""}<td style="width:1.6in"><b>${esc(d.name)}</b></td><td class="small">${esc(d.why)}</td></tr>`)).join("")}</tbody></table></div>`;

export function tavola(): string[] {
  const intro = page(`<a id="tavola"></a><div class="kicker">Birra a tavola</div><h2>Le regole dell'abbinamento</h2>
    <p>Abbinare birra e cibo è più facile che con il vino: la birra ha bollicine, amaro, dolcezza di malto e tostature, e ognuna di queste cose lavora con il piatto.</p>
    <h3>Intensità con intensità</h3><p>Una birra leggera sparisce accanto a uno stufato; una imperial stout schiaccia un pesce al vapore. Cerca birre e piatti della stessa "forza".</p>
    <h3>Affinità</h3><p>Il caramello del malto richiama la crosta della carne arrosto, il tostato richiama il cioccolato e il caffè, il luppolo agrumato richiama le erbe e gli agrumi del piatto.</p>
    <h3>Contrasto</h3><p>L'acidità e la dolcezza si bilanciano: una birra acida con un formaggio grasso, una birra dolce e forte con un formaggio erborinato salato.</p>
    <h3>Pulizia</h3><p>Le bollicine e l'amaro "puliscono" la bocca dal grasso e dal fritto: ogni boccone sembra il primo. È il segreto della pizza con la birra.</p>
    <h3>Il piccante</h3><p>Il piccante amplifica l'amaro e l'alcol: con i piatti piccanti meglio birre poco alcoliche. Le IPA lo esaltano, per chi lo ama.</p>
    <h3>Temperatura di servizio</h3><p>Lager e birre chiare 4–7 °C, ale e ambrate 8–10 °C, scure e forti 10–14 °C. Troppo freddo spegne i profumi.</p>`);

  const famOf = new Map<string, string[]>();
  for (const s of styles) famOf.set(s.pairingFamily!, [...(famOf.get(s.pairingFamily!) ?? []), s.name]);
  const index = page(`<h2>Quale famiglia per il tuo stile</h2>
    <p>Gli abbinamenti delle pagine seguenti sono raccolti per famiglie di stili. Trova il tuo stile e vai alla sua famiglia.</p>
    <table><thead><tr><th>Famiglia</th><th>Stili</th></tr></thead><tbody>${pairings
      .map((p) => `<tr><td style="width:1.6in"><b>${esc(p.family)}</b></td><td class="small">${(famOf.get(p.family) ?? []).map(esc).join(", ")}</td></tr>`)
      .join("")}</tbody></table>`);

  const pages = [intro, index];
  for (let i = 0; i < pairings.length; i += 2) pages.push(page(pairings.slice(i, i + 2).map(family).join("")));
  return pages;
}
