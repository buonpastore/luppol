import { fmtIt, hydrometerCorrection, plato, primingGrams, barToPsi, PRIMING_FACTORS, type PrimingSugar } from "../../shared/formulas";
import { styles } from "../../shared/data";
import { esc, page } from "../layout";

const f = fmtIt;
const CO2 = "CO<sub>2</sub>";

const tbl = (heads: string[], rows: (string | number)[][], numeric: boolean[] = []) =>
  `<table><thead><tr>${heads.map((h, i) => `<th${numeric[i] ? ' class="n"' : ""}>${h}</th>`).join("")}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c, i) => `<td${numeric[i] ? ' class="n"' : ""}>${c}</td>`).join("")}</tr>`)
    .join("")}</tbody></table>`;

const SUGAR_LABEL: Record<PrimingSugar, string> = { saccarosio: "Zucchero bianco", destrosio: "Destrosio", miele: "Miele", dme: "Estratto secco (DME)" };

function formule() {
  return page(`<a id="prontuario"></a><div class="kicker">Il prontuario</div><h2>Le formule della cotta</h2>
    <div class="box"><h3>Grado alcolico</h3><p>ABV % = (OG − FG) × 131,25</p>
      <p class="muted small">Esempio: OG 1,050 e FG 1,010 → 0,040 × 131,25 = 5,3% vol.</p></div>
    <div class="box"><h3>Attenuazione apparente</h3><p>Attenuazione % = (OG − FG) ÷ (OG − 1) × 100</p>
      <p class="muted small">Esempio: (1,050 − 1,010) ÷ 0,050 × 100 = 80%. Confrontala con quella dichiarata del lievito.</p></div>
    <div class="box"><h3>Efficienza d'impianto</h3><p>Efficienza % = punti × litri ÷ Σ(kg × potenziale) × 100</p>
      <p class="muted small">I punti sono le ultime cifre della densità: 1,050 → 50. Il potenziale di ogni malto (punti per kg per litro) è nella tabella dei malti. Esempio: 50 × 20 L ÷ (4,5 kg × 300) × 100 = 74%.</p></div>
    <div class="box"><h3>Correggere la densità prima del lievito</h3>
      <p><b>Troppo bassa:</b> grammi di zucchero = punti mancanti × litri ÷ 384 × 1000 (con estratto secco: ÷ 360).</p>
      <p><b>Troppo alta:</b> litri d'acqua da aggiungere = litri × (punti misurati ÷ punti voluti) − litri.</p>
      <p class="muted small">Esempio: 20 L a 1,045 invece di 1,050 → 5 × 20 ÷ 384 × 1000 ≈ 260 g di zucchero.</p></div>
    <div class="box"><h3>Calorie</h3><p>kcal per 100 ml = (6,9 × ABW + 4 × (estratto reale − 0,1)) × FG</p>
      <p class="muted small">ABW = 0,79 × ABV ÷ FG; estratto reale = 0,1808 × °P(OG) + 0,8192 × °P(FG). Una birra da 5% vol. ha circa 140–160 kcal in 33 cl.</p></div>`);
}

function priming() {
  const vols = [1.8, 2.0, 2.2, 2.4, 2.6, 2.8, 3.0, 3.2, 3.5];
  const sugars = Object.keys(PRIMING_FACTORS) as PrimingSugar[];
  const rows = vols.map((v) => [f(v, 1), ...sugars.map((s) => f(primingGrams(20, v, 20, s), 0))]);
  return page(`<h2>Priming: quanto zucchero in bottiglia</h2>
    <p>Grammi da sciogliere in <b>20 litri</b> di birra che ha fermentato al massimo a <b>20 °C</b>, per ottenere i volumi di ${CO2} indicati. Per altri volumi, dividi per 20 e moltiplica per i tuoi litri.</p>
    ${tbl(["Volumi di " + CO2, ...sugars.map((s) => SUGAR_LABEL[s] + " (g)")], rows, [false, true, true, true, true])}
    <h3 style="margin-top:0.15in">Come si calcola</h3>
    <p>Grammi = (volumi voluti − ${CO2} residua) × fattore × litri.</p>
    <p>La ${CO2} residua dipende dalla temperatura <b>più alta</b> raggiunta in fermentazione: a 16 °C è circa 1,0 volumi, a 20 °C circa 0,86, a 24 °C circa 0,74.</p>
    <p>Fattori in grammi per litro per volume: zucchero bianco ${f(PRIMING_FACTORS.saccarosio, 2)}, destrosio ${f(PRIMING_FACTORS.destrosio, 2)}, miele ${f(PRIMING_FACTORS.miele, 2)}, estratto secco ${f(PRIMING_FACTORS.dme, 2)}.</p>
    <p class="muted small">Sciogli lo zucchero in poca acqua bollita, lascia raffreddare e mescolalo delicatamente alla birra nel secchio di imbottigliamento. Oltre 3 volumi usa bottiglie robuste.</p>`);
}

function co2PerStile() {
  const list = styles.filter((s) => s.co2).sort((a, b) => a.name.localeCompare(b.name, "it"));
  const half = Math.ceil(list.length / 2);
  const col = (part: typeof list) =>
    tbl(["Stile", "Volumi"], part.map((s) => [esc(s.name), `${f(s.co2![0], 1)}–${f(s.co2![1], 1)}`]), [false, true]);
  return page(`<h2>Volumi di ${CO2} per stile</h2>
    <p>Valori tipici: scegli il centro dell'intervallo se è la prima volta che fai lo stile.</p>
    <div class="grid2"><div>${col(list.slice(0, half))}</div><div>${col(list.slice(half))}</div></div>`);
}

function correzioneDensita() {
  const temps = [10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 35, 38, 40];
  const sgs = [1.04, 1.05, 1.06, 1.07, 1.08];
  const rows = temps.map((t) => [`${t} °C`, ...sgs.map((g) => f(hydrometerCorrection(g, t), 3))]);
  return page(`<h2>Correzione della densità per temperatura</h2>
    <p>Il densimetro è tarato a <b>20 °C</b>: se il campione è più caldo legge meno del vero, se è più freddo legge di più. Cerca la riga della temperatura del campione e la colonna della lettura: la cella è la densità vera.</p>
    ${tbl(["Campione", ...sgs.map((g) => "Letto " + f(g, 3))], rows, [false, true, true, true, true, true])}
    <p class="muted small" style="margin-top:0.1in">Se il tuo densimetro è tarato a 15,5 °C (60 °F), le correzioni sono leggermente diverse: usa l'app e indica la temperatura di taratura. Sopra i 40 °C la misura è poco affidabile: raffredda il campione.</p>`);
}

function conversioni() {
  const sg: number[] = [];
  for (let g = 1.03; g <= 1.1001; g += 0.005) sg.push(Math.round(g * 1000) / 1000);
  const half = Math.ceil(sg.length / 2);
  const col = (part: number[]) => tbl(["Densità", "°Plato"], part.map((g) => [f(g, 3), f(plato(g), 1)]), [true, true]);
  const bars = [0.5, 1, 1.5, 2, 2.5, 3];
  return page(`<h2>Conversioni</h2>
    <h3>Densità e gradi Plato</h3>
    <p>°P = 259 − 259 ÷ densità. Regola rapida: i punti divisi per 4 danno circa i gradi Plato (1,048 → 12 °P).</p>
    <div class="grid2"><div>${col(sg.slice(0, half))}</div><div>${col(sg.slice(half))}</div></div>
    <h3 style="margin-top:0.15in">Pressione</h3>
    ${tbl(["bar", ...bars.map((b) => f(b, 1))], [["PSI", ...bars.map((b) => f(barToPsi(b), 1))]], [false, true, true, true, true, true, true])}
    <h3 style="margin-top:0.15in">Misure utili</h3>
    ${tbl(["Da", "A"], [["1 gallone USA", "3,785 litri"], ["1 libbra", "453,6 grammi"], ["1 oncia", "28,35 grammi"], ["°C", "(°F − 32) × 5 ÷ 9"], ["EBC", "SRM × 1,97"]])}`);
}

function ph() {
  return page(`<h2>Acqua e pH del mash</h2>
    <p>Il pH del mash, misurato a temperatura ambiente dopo 10–15 minuti, dovrebbe stare tra <b>5,2 e 5,6</b>. Tra 5,3 e 5,5 gli enzimi lavorano meglio, il mosto è più limpido e l'amaro più pulito.</p>
    <h3>Correggere il pH (indicativo, per 19 litri di acqua di mash)</h3>
    ${tbl(["Situazione", "Correzione per ogni 0,1 di pH"], [
      ["pH troppo alto (tipico delle birre chiare)", "circa 1,1 ml di acido lattico 80%"],
      ["pH troppo basso (tipico delle birre scure)", "circa 1,5 g di bicarbonato di sodio"],
    ])}
    <p class="muted small">Aggiungi metà della dose, mescola, aspetta 5 minuti e rimisura. I valori dipendono molto dall'acqua di partenza.</p>
    <h3>I sali e cosa fanno</h3>
    ${tbl(["Sale", "Porta", "Effetto"], [
      ["Gesso (solfato di calcio)", "calcio, solfato", "amaro più secco e deciso: IPA, pale ale"],
      ["Cloruro di calcio", "calcio, cloruro", "corpo più morbido e maltato: NEIPA, stout, lager scure"],
      ["Sale inglese (solfato di magnesio)", "magnesio, solfato", "come il gesso, a piccole dosi"],
      ["Bicarbonato di sodio", "sodio, bicarbonato", "alza il pH per le birre molto scure"],
    ])}
    <h3>Il cloro</h3>
    <p>L'acqua di rubinetto spesso contiene cloro o clorammina, che con il malto danno sentori medicinali. Usa un filtro a carbone attivo, oppure mezza compressa di metabisolfito di potassio ogni 75 litri.</p>
    <div class="box small"><b>Rapporto solfato/cloruro.</b> Sopra 2:1 l'amaro è in primo piano; sotto 1:1 la birra è più morbida e rotonda. Per partire da un'acqua neutra, puoi diluire l'acqua di rubinetto con acqua osmotizzata.</div>`);
}

function mash() {
  return page(`<h2>Le temperature del mash</h2>
    <p>Ogni temperatura favorisce enzimi diversi: scegliere la sosta significa scegliere quanto sarà secca o corposa la birra.</p>
    ${tbl(["Temperatura", "Sosta", "Cosa succede", "Quando usarla"], [
      ["43–46 °C", "Ferulica / acida", "Libera i precursori dei profumi di chiodo di garofano", "Weizen e Weiss"],
      ["50–55 °C", "Proteica", "Spezza le proteine: più limpidezza, meno corpo e schiuma", "Solo con molti cereali non maltati"],
      ["62–65 °C", "Beta-amilasi", "Zuccheri molto fermentabili: birra secca", "Saison, IPA, lager chiare"],
      ["66–68 °C", "Equilibrio", "Un po' di tutto: corpo medio", "La maggior parte degli stili"],
      ["69–72 °C", "Alfa-amilasi", "Più destrine: corpo pieno, finale morbido", "Stout dolci, scotch ale, birre da meditazione"],
      ["75–78 °C", "Mash out", "Ferma gli enzimi e rende il mosto più fluido", "A fine mash, prima della filtrazione"],
    ])}
    <h3 style="margin-top:0.15in">Rapporti e volumi</h3>
    <p>Per un mash a infusione usa <b>2,5–3,5 litri d'acqua per kg</b> di malto. Più denso favorisce la beta-amilasi, più liquido è più facile da mescolare. Lo sparge si fa con acqua a 75–78 °C, senza superare gli 80 °C per non estrarre tannini.</p>
    <p>Perdite da mettere in conto: circa <b>1 litro per kg</b> di trebbie, il 10–15% per ora di bollitura, e 1–2 litri di fondo nel fermentatore.</p>
    <h3>La bollitura</h3>
    <p>Almeno 60 minuti, 90 con molto malto Pils, a bollore vivace e <b>senza coperchio</b>, così il DMS (odore di mais cotto) evapora. Aggiungi il chiarificante (Irish moss o Protafloc) a 10–15 minuti dalla fine.</p>`);
}

function lieviti() {
  return page(`<h2>Lieviti: temperature e caratteri</h2>
    <p>La temperatura che conta è quella <b>della birra</b>, che nei primi giorni supera l'ambiente di 2–4 °C.</p>
    ${tbl(["Famiglia", "Temperatura", "Attenuazione", "Carattere"], [
      ["Ale americano", "17–20 °C", "73–80%", "Pulito e neutro: lascia parlare malti e luppoli"],
      ["Ale inglese", "17–21 °C", "68–75%", "Fruttato leggero, corpo più pieno, flocculazione alta"],
      ["Weizen bavarese", "17–22 °C", "72–78%", "Banana (più caldo) e chiodo di garofano (più fresco)"],
      ["Belga d'abbazia", "18–24 °C", "75–82%", "Frutta, spezie, alcoli superiori: lascialo salire piano"],
      ["Saison", "20–30 °C", "85–95%", "Pepe, agrumi, finale secchissimo"],
      ["Kölsch / Altbier", "13–17 °C", "73–78%", "Ale pulitissima, quasi da lager"],
      ["Lager", "9–13 °C", "75–82%", "Pulito e netto: serve controllo della temperatura e maturazione al freddo"],
      ["Kveik", "25–37 °C", "75–85%", "Rapidissimo, fruttato: perfetto per l'estate"],
    ])}
    <h3 style="margin-top:0.15in">Quanto lievito</h3>
    <p>Per 20 litri fino a 1,060: una bustina di lievito secco (11 g) o una confezione liquida fresca. Oltre 1,060, per le lager o per le confezioni vecchie: due bustine, o uno starter.</p>
    <h3>Il riposo del diacetile</h3>
    <p>Con le lager, quando mancano 2–5 punti alla densità finale, alza la temperatura a 18 °C per 2–3 giorni: il lievito riassorbe il diacetile (sapore di burro).</p>`);
}

function malti() {
  return page(`<h2>I malti più usati</h2>
    <p>Il <b>potenziale</b> è quanti punti di densità dà 1 kg di malto in 1 litro, al 100% di efficienza. Il colore è indicativo: cambia tra malterie.</p>
    ${tbl(["Malto", "Colore (EBC)", "Potenziale", "Fino al", "Cosa dà"], [
      ["Pils", "3–4", "300", "100%", "Base chiara, cereale delicato"],
      ["Pale Ale", "5–7", "300", "100%", "Base con più biscotto"],
      ["Vienna", "6–10", "295", "100%", "Pane tostato, colore dorato"],
      ["Monaco", "12–25", "290", "100%", "Crosta di pane, maltato"],
      ["Frumento", "3–5", "315", "70%", "Schiuma, corpo, freschezza"],
      ["Carapils / Carafoam", "3–5", "270", "10%", "Schiuma e corpo senza colore"],
      ["Caramel 40 (EBC ~80)", "70–90", "270", "15%", "Caramello, colore ambrato"],
      ["Caramel 120 (EBC ~240)", "220–260", "270", "10%", "Uvetta, toffee, rosso"],
      ["Biscuit", "45–55", "290", "10%", "Biscotto, crosta di pane"],
      ["Chocolate", "800–1000", "245", "8%", "Cacao, caffè morbido"],
      ["Orzo tostato", "1000–1300", "245", "5%", "Caffè, tostato secco"],
      ["Fiocchi d'avena", "2–3", "270", "20%", "Bocca vellutata"],
      ["Fiocchi di mais", "1–2", "310", "30%", "Leggerezza, dolce delicato"],
      ["Zucchero bianco", "0", "384", "15%", "Alcol senza corpo: asciuga"],
    ], [false, true, true, true, false])}
    <p class="muted small" style="margin-top:0.1in">"Fino al" è la quota massima consigliata sul totale dei malti.</p>`);
}

function problemi() {
  return page(`<h2>Quando qualcosa non va</h2>
    ${tbl(["Sapore o odore", "Si chiama", "Causa probabile", "Cosa fare la prossima volta"], [
      ["Burro, caramella mou", "Diacetile", "Fermentazione troppo breve o fredda", "Riposo del diacetile, più tempo prima di imbottigliare"],
      ["Mais cotto, verdura", "DMS", "Bollitura debole o coperta, raffreddamento lento", "Bollore vivace senza coperchio, raffreddare in fretta"],
      ["Mela verde", "Acetaldeide", "Birra troppo giovane", "Aspettare: il lievito la riassorbe"],
      ["Solvente, alcol bruciante", "Alcoli superiori", "Fermentazione troppo calda", "Controllare la temperatura nei primi 3 giorni"],
      ["Cerotto, medicinale", "Fenoli", "Cloro nell'acqua o infezione", "Filtro a carbone o metabisolfito; sanificare"],
      ["Cartone bagnato, sherry", "Ossidazione", "Ossigeno dopo la fermentazione", "Travasi delicati, niente schizzi, bottiglie piene"],
      ["Acido, aceto, gushing", "Infezione", "Sanificazione insufficiente", "Sanificare tutto ciò che tocca il mosto freddo"],
      ["Astringente, buccia", "Tannini", "Sparge troppo caldo o pH alto", "Sparge sotto gli 80 °C, pH sotto 5,8"],
      ["Piatta in bottiglia", "Poca carbonazione", "Troppo freddo o poco tempo", "Due settimane a 18–22 °C prima del frigo"],
    ])}
    <p class="small" style="margin-top:0.12in">Annota sempre nella scheda cosa hai sentito e quando: nella maggior parte dei casi il diario mostra subito la causa.</p>`);
}

const GLOSSARIO: [string, string][] = [
  ["ABV", "Alcol per volume, in %."],
  ["All-grain", "Birra fatta partendo dai malti in grani, senza estratti."],
  ["Alfa acidi (α)", "Percentuale di sostanze amaricanti del luppolo: più è alta, più amaro dà a parità di grammi."],
  ["Attenuazione", "Quanta parte degli zuccheri il lievito ha trasformato: dipende dal lievito e dal mash."],
  ["BIAB", "Brew in a bag: mash e bollitura nella stessa pentola, con i grani in un sacco."],
  ["Bollitura", "Fase in cui il mosto bolle con i luppoli: sterilizza, concentra, estrae l'amaro."],
  ["Carbonazione", "Quantità di anidride carbonica disciolta, in volumi."],
  ["Cold crash", "Abbassare la temperatura a fine fermentazione per far depositare lievito e torbidità."],
  ["DME / LME", "Estratto di malto secco / liquido."],
  ["Dry hop", "Luppolo aggiunto a freddo, in fermentazione: dà profumo senza amaro."],
  ["EBC", "Scala europea del colore. Una Pils sta intorno a 6, una stout oltre 60."],
  ["Efficienza", "Quanta parte degli zuccheri potenziali dei malti finisce davvero nel mosto."],
  ["FG", "Final gravity: densità a fine fermentazione."],
  ["Flocculazione", "Tendenza del lievito ad aggregarsi e depositarsi."],
  ["Gorgogliatore", "Valvola che fa uscire la CO<sub>2</sub> dal fermentatore senza far entrare aria."],
  ["IBU", "Unità di amaro: milligrammi di iso-alfa acidi per litro."],
  ["Inoculo", "Aggiunta del lievito al mosto raffreddato."],
  ["Mash", "Ammostamento: malto in acqua calda perché gli enzimi trasformino l'amido in zuccheri."],
  ["Mash out", "Sosta finale a 75–78 °C che ferma gli enzimi."],
  ["Mosto", "Il liquido zuccherino prima della fermentazione."],
  ["OG", "Original gravity: densità prima della fermentazione."],
  ["Plato (°P)", "Densità espressa come percentuale di zucchero in peso."],
  ["Priming", "Zucchero aggiunto all'imbottigliamento per la rifermentazione in bottiglia."],
  ["Punti", "Le ultime cifre della densità: 1,050 sono 50 punti."],
  ["Sanificare", "Eliminare i microrganismi da tutto ciò che tocca il mosto freddo. Pulire non basta."],
  ["Sparge", "Risciacquo delle trebbie con acqua calda per recuperare gli zuccheri."],
  ["Starter", "Piccolo mosto preparato in anticipo per moltiplicare il lievito."],
  ["Trebbie", "I grani esausti dopo il mash."],
  ["Whirlpool", "Vortice del mosto a fine bollitura: raccoglie i residui al centro. Qui si aggiungono i luppoli d'aroma a 70–80 °C."],
];

function glossario(): string[] {
  const half = Math.ceil(GLOSSARIO.length / 2);
  const block = (items: [string, string][]) =>
    `<table><tbody>${items.map(([t, d]) => `<tr><th style="width:1.25in">${t}</th><td>${d}</td></tr>`).join("")}</tbody></table>`;
  return [page(`<h2>Glossario</h2>${block(GLOSSARIO.slice(0, half))}`), page(`<h2>Glossario <span class="muted" style="font-size:10pt">(segue)</span></h2>${block(GLOSSARIO.slice(half))}`)];
}

export function prontuario(): string[] {
  return [formule(), priming(), co2PerStile(), correzioneDensita(), conversioni(), ph(), mash(), lieviti(), malti(), problemi(), ...glossario()];
}
