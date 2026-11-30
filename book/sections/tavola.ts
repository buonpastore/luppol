import { pairings, styles } from "../../shared/data";
import type { Course, Pairing } from "../../shared/types";
import { esc, page } from "../layout";

const COURSES: [Course, string][] = [["antipasto", "Antipasti"], ["primo", "Primi"], ["secondo", "Secondi"], ["dolce", "Dolci"]];

const family = (p: Pairing) => `<div class="half"><h3>${esc(p.family)}</h3><p class="small muted">${esc(p.intro)}</p>
  <table><tbody>${COURSES.flatMap(([c, label]) => p.dishes[c].map((d, i) =>
    `<tr>${i === 0 ? `<th rowspan="${p.dishes[c].length}" style="width:0.75in">${label}</th>` : ""}<td style="width:1.6in"><b>${esc(d.name)}</b></td><td class="small">${esc(d.why)}</td></tr>`)).join("")}</tbody></table></div>`;

export function tavola(): string[] {
  const intro = page(`<a id="tavola"></a><div class="kicker">Birra a tavola</div><h2>Le regole dell'abbinamento</h2>
    <p>Abbinare birra e cibo è più facile di quanto sembri, e spesso più facile che con il vino: la birra ha bollicine, amaro, dolcezza di malto, tostature e a volte acidità, e ognuna di queste cose lavora con il piatto. Non servono regole rigide: bastano cinque principi e un po' di curiosità.</p>
    <h3>1. Intensità con intensità</h3><p>È la regola più importante. Una birra leggera sparisce accanto a uno stufato di cinghiale; una imperial stout schiaccia un branzino al vapore. Cerca birre e piatti della stessa "forza": una pils con il pesce crudo, una doppelbock con l'arrosto, un barley wine con un formaggio molto stagionato.</p>
    <h3>2. Affinità: aromi che si richiamano</h3><p>Il caramello del malto richiama la crosta della carne arrosto e la cipolla caramellata; il tostato richiama il cioccolato, il caffè e la brace; il luppolo agrumato richiama le erbe, il limone e lo zenzero; le note di banana e chiodo di garofano di una weizen richiamano i dolci speziati.</p>
    <h3>3. Contrasto: opposti che si bilanciano</h3><p>L'acidità bilancia il grasso, il dolce bilancia il salato e il piccante. Una birra acida con una burrata o un'anatra, una birra dolce e forte con un gorgonzola o un pecorino molto saporito: due sapori opposti che insieme trovano un equilibrio.</p>
    <h3>4. Pulizia: bollicine e amaro</h3><p>Le bollicine e l'amaro "puliscono" la bocca dal grasso e dal fritto, così ogni boccone sembra il primo. È il segreto della pizza con la birra e della frittura di pesce con una lager ben fredda.</p>
    <h3>5. Attenzione al piccante e al dolce</h3><p>Il piccante amplifica l'amaro e l'alcol: con i piatti molto piccanti meglio birre poco alcoliche e poco amare, a meno che non ami l'effetto "fuoco" di una IPA. Con i dolci la birra deve essere almeno dolce quanto il dessert, altrimenti sembrerà acida e amara.</p>
    <h3>Temperatura di servizio</h3><p>Lager e birre chiare 4–7 °C, ale e ambrate 8–10 °C, scure e forti 10–14 °C. Troppo freddo spegne i profumi: tira fuori la birra dal frigo qualche minuto prima. Annota gli abbinamenti riusciti nelle schede di degustazione: sono i consigli più preziosi da dare agli amici.</p>`, { full: true });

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
