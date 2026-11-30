import { quotes } from "../../shared/data";
import { blankTable, esc, field, lines, page, row, stars } from "../layout";
import { aromaRow, tastingScales } from "./degustazioni";

export const SCHEDE = 40;

function left(n: number) {
  return page(`${n === 1 ? '<a id="schede"></a>' : ""}<div class="kicker">Cotta n° ${n} · ricetta e giornata di cotta</div>
    ${row(field("Nome"), field("Stile", "1.9in"))}
    ${row(field("Data"), field("Litri"), field("OG obiettivo"), field("FG obiettivo"), field("IBU"), field("EBC"))}
    <h3>Malti</h3>${blankTable(["Malto", "kg", "%", "EBC"], 6, ["", "0.6in", "0.5in", "0.55in"])}
    <h3>Luppoli e aggiunte</h3>${blankTable(["Luppolo / aggiunta", "g", "α %", "Minuto o fase"], 6, ["", "0.55in", "0.5in", "1.25in"])}
    ${row(field("Lievito"), field("Quantità / starter", "2.1in"))}
    <h3>Acqua</h3>
    ${row(field("Mash L"), field("Sparge L"), field("Sparge °C"), field("pH iniziale"))}
    ${row(field("Sali e acidi"), field("pH del mash", "1.3in"))}
    <h3>Mash</h3>${row(field("1ª sosta °C × min"), field("2ª sosta °C × min"))}${row(field("3ª sosta °C × min"), field("Mash out °C × min"))}
    <h3>Bollitura e raffreddamento</h3>
    ${row(field("Densità pre-boil"), field("Litri pre-boil"), field("Minuti"))}
    ${row(field("OG misurata"), field("Litri in fermentatore"), field("Inoculo a °C"), field("Efficienza %"))}
    <h3>Note della giornata</h3>${lines(3)}`);
}

function right(n: number) {
  const q = quotes[(n - 1) % quotes.length];
  return page(`<div class="kicker">Cotta n° ${n} · fermentazione, bottiglia e assaggio</div>
    <h3>Diario di fermentazione</h3>${blankTable(["Data", "°C", "Densità", "Note"], 8, ["0.8in", "0.5in", "0.75in", ""])}
    ${row(field("FG"), field("Attenuazione %"), field("Alcol %"), field("Dry hop / aggiunte"))}
    <h3>Imbottigliamento</h3>
    ${row(field("Data"), field("Litri"), field("Metodo (priming, fusto…)", "2.3in"))}
    ${row(field("Zucchero g"), field("Volumi CO₂".replace("₂", "<sub>2</sub>")), field("Bottiglie 33 cl"), field("Bottiglie 66 cl"))}
    <h3>Assaggio</h3>
    ${row(field("Data"), field("Temperatura di servizio"))}
    ${tastingScales()}
    ${aromaRow()}
    <div class="frow" style="align-items:center"><em style="font-style:normal;font-size:7.5pt;font-weight:600;margin-right:6pt">Voto</em>${stars()}<span style="flex:1"></span>${field("La rifarei? Sì / No / Con modifiche", "3.4in")}</div>
    <h3>Cosa cambierei la prossima volta</h3>${lines(5)}`, { footer: esc(q.text) });
}

export function schede(): string[] {
  const pages: string[] = [];
  for (let n = 1; n <= SCHEDE; n++) pages.push(left(n), right(n));
  return pages;
}
