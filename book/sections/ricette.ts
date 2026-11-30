import { fmtIt } from "../../shared/formulas";
import { calcRecipe } from "../../shared/recipeCalc";
import { recipes, styles } from "../../shared/data";
import type { Recipe } from "../../shared/types";
import { esc, lines, page } from "../layout";

const f = fmtIt;

function recipePage(r: Recipe, i: number) {
  const s = calcRecipe(r);
  const style = styles.find((x) => x.id === r.styleId)!;
  const totKg = r.grains.reduce((a, g) => a + g.kg, 0);
  return page(`<div class="kicker">Ricetta Luppol n° ${i + 1} · ${esc(style.name)}</div><h2>${esc(r.name)}</h2>
    <div class="stats">
      <div><b>Litri</b>${f(r.batchL, 0)}</div><div><b>OG</b>${f(s.og, 3)}</div><div><b>FG</b>${f(s.fg, 3)}</div>
      <div><b>Alcol %</b>${f(s.abv, 1)}</div><div><b>IBU</b>${f(s.ibu, 0)}</div><div><b>EBC</b>${f(s.ebc, 0)}</div><div><b>Efficienza</b>${r.efficiency}%</div>
    </div>
    <p>${esc(r.description)}</p>
    <div class="grid2"><div>
      <h3>Malti</h3><table><tbody>${r.grains.map((g) => `<tr><td>${esc(g.name)}</td><td class="n">${f(g.kg, 2)} kg</td><td class="n">${f((g.kg / totKg) * 100, 0)}%</td></tr>`).join("")}</tbody></table>
      <h3>Mash</h3><table><tbody>${r.mash.map((m) => `<tr><td>${m.tempC} °C</td><td class="n">${m.min} min</td></tr>`).join("")}</tbody></table>
    </div><div>
      <h3>Luppoli</h3><table><tbody>${r.hops.map((h) => `<tr><td>${esc(h.name)} <span class="muted small">α ${f(h.alpha, 1)}%</span></td><td class="n">${h.g} g</td><td>${h.use === "bollitura" ? `${h.min} min` : h.use}</td></tr>`).join("")}</tbody></table>
      <h3>Lievito e fermentazione</h3><p>${esc(r.yeast.name)}, a ${r.fermTempC} °C. Bollitura ${r.boilMin} minuti. Carbonazione ${f(r.co2Vol, 1)} volumi.</p>
    </div></div>
    <div class="box small" style="margin-top:0.08in"><b>Note.</b> ${esc(r.notes)}</div>
    <div class="kicker" style="margin-top:0.1in">Le mie note su questa ricetta</div>${lines(8)}`);
}

/** Le sei ricette del libro (le altre restano nei dati e nell'app). */
export const BOOK_RECIPES = ["biondina-del-centenario", "pale-di-casa", "saison-della-cascina", "bianca-di-baviera", "porter-del-porto", "ipa-del-cinquantenario"];

export function ricette(): string[] {
  const intro = page(`<a id="ricette"></a><div class="kicker">Sei ricette Luppol</div><h2>Prima di iniziare</h2>
    <p>Queste sei ricette partono da alcune delle ricette casalinghe più preparate e apprezzate dalle community di homebrewer, riviste e riformulate da Luppol: malti, luppoli e procedimenti sono stati cambiati e ricalcolati.</p>
    <h3>Su quale impianto</h3>
    <p>Tutte le ricette sono per <b>20 litri in fermentatore</b> con un'<b>efficienza del 72%</b>. Se il tuo impianto rende di più o di meno, correggi i malti in proporzione: per esempio, con il 65% moltiplica tutti i kg per 72 ÷ 65 = 1,11.</p>
    <h3>I luppoli</h3>
    <p>Gli alfa acidi cambiano ogni anno. Se il tuo luppolo d'amaro ha un α diverso, ricalcola i grammi: grammi nuovi = grammi della ricetta × α della ricetta ÷ α del tuo luppolo. I luppoli in whirlpool e in dry hop non vanno corretti.</p>
    <h3>I valori</h3>
    <p>Densità, amaro e colore sono calcolati con le formule del prontuario (amaro con il metodo Tinseth, colore con il metodo Morey). Le tue misure saranno un po' diverse: segnale nella scheda e la prossima volta saprai come correggere.</p>
    <h3>Da ricetta a scheda</h3>
    <p>Prima di iniziare, copia la ricetta su una scheda di cotta: ti servirà per annotare quello che cambia davvero.</p>`);
  return [intro, ...recipes.filter((r) => BOOK_RECIPES.includes(r.id)).map(recipePage)];
}
