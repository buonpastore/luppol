import { useState } from "react";
import {
  abv, apparentAttenuation, barToPsi, efficiency, fmtIt, hydrometerCorrection, plato, primingGrams, sgFromPlato,
  PRIMING_FACTORS, type PrimingSugar,
} from "../../../shared/formulas";
import { styles } from "../../../shared/data";
import { NumberField, num } from "../components/NumberField";

const SUGARS: Record<PrimingSugar, string> = { saccarosio: "Zucchero bianco", destrosio: "Destrosio", miele: "Miele", dme: "Estratto di malto secco" };
const MALTS: [string, number][] = [
  ["Malto base (Pils, Pale)", 300], ["Vienna", 295], ["Monaco", 290], ["Frumento", 315], ["Caramello / crystal", 270],
  ["Biscuit", 290], ["Tostati (chocolate, orzo tostato)", 245], ["Fiocchi d'avena", 270], ["Fiocchi di mais", 310], ["Zucchero", 384],
];

const Desc = ({ children }: { children: React.ReactNode }) => <p className="calc-desc" data-testid="descrizione-calcolatore">{children}</p>;
const Result = ({ children }: { children: React.ReactNode }) => <p className="result" data-testid="risultato" aria-live="polite">{children}</p>;

function Priming() {
  const [l, setL] = useState("20");
  const [vol, setVol] = useState("2,4");
  const [t, setT] = useState("20");
  const [sugar, setSugar] = useState<PrimingSugar>("saccarosio");
  const [style, setStyle] = useState("");
  const L = num(l), V = num(vol), T = num(t);
  const st = styles.find((s) => s.id === style);
  return (
    <article className="calc" data-testid="priming">
      <h2>Priming</h2>
      <Desc>Quanto zucchero aggiungere alla birra appena prima di imbottigliarla, perché in bottiglia si formino le bollicine giuste: né piatta né esplosiva. Scegli lo stile per partire dai volumi consigliati.</Desc>
      <div className="nf">
        <label htmlFor="stile-priming">Stile (suggerisce i volumi)</label>
        <select id="stile-priming" value={style} onChange={(e) => {
          setStyle(e.target.value);
          const s = styles.find((x) => x.id === e.target.value);
          if (s?.co2) setVol(fmtIt((s.co2[0] + s.co2[1]) / 2, 1));
        }}>
          <option value="">—</option>
          {styles.filter((s) => s.co2).sort((a, b) => a.name.localeCompare(b.name, "it")).map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </div>
      <NumberField label="Litri" value={l} onChange={setL} />
      <NumberField label="Volumi di CO2" value={vol} onChange={setVol} hint={st?.co2 ? `Per ${st.name}: ${fmtIt(st.co2[0], 1)}–${fmtIt(st.co2[1], 1)}` : undefined} />
      <NumberField label="Temperatura massima di fermentazione (°C)" value={t} onChange={setT} />
      <div className="nf">
        <label htmlFor="zucchero">Zucchero</label>
        <select id="zucchero" value={sugar} onChange={(e) => setSugar(e.target.value as PrimingSugar)}>
          {(Object.keys(PRIMING_FACTORS) as PrimingSugar[]).map((k) => <option key={k} value={k}>{SUGARS[k]}</option>)}
        </select>
      </div>
      <Result>{L != null && V != null && T != null ? `${fmtIt(primingGrams(L, V, T, sugar), 0)} g` : "—"}</Result>
    </article>
  );
}

function Alcol() {
  const [og, setOg] = useState("1,050");
  const [fg, setFg] = useState("1,010");
  const O = num(og), F = num(fg);
  const a = O != null && F != null ? abv(O, F) : null;
  const att = O != null && F != null ? apparentAttenuation(O, F) : null;
  return (
    <article className="calc">
      <h2>Grado alcolico e attenuazione</h2>
      <Desc>Dalla densità misurata prima e dopo la fermentazione ricavi il grado alcolico della birra finita e quanto zucchero ha consumato il lievito. Un'attenuazione molto più bassa del previsto può voler dire fermentazione bloccata.</Desc>
      <NumberField label="Densità iniziale (OG)" value={og} onChange={setOg} />
      <NumberField label="Densità finale (FG)" value={fg} onChange={setFg} />
      <p className="result">{a != null && att != null ? `${fmtIt(a, 1)}% vol · attenuazione ${fmtIt(att, 0)}%` : "La densità finale deve essere più bassa di quella iniziale"}</p>
    </article>
  );
}

function Correzione() {
  const [sg, setSg] = useState("1,050");
  const [t, setT] = useState("30");
  const [cal, setCal] = useState("20");
  const S = num(sg), T = num(t), C = num(cal);
  return (
    <article className="calc">
      <h2>Correzione della densità</h2>
      <Desc>Il densimetro è tarato per una certa temperatura: se misuri il mosto ancora caldo, la lettura è sbagliata. Inserisci la lettura e la temperatura del campione e ottieni la densità vera.</Desc>
      <NumberField label="Densità letta" value={sg} onChange={setSg} />
      <NumberField label="Temperatura del campione (°C)" value={t} onChange={setT} />
      <NumberField label="Temperatura di taratura del densimetro (°C)" value={cal} onChange={setCal} hint="Di solito 20 °C, a volte 15,5 °C" />
      <p className="result">{S != null && T != null && C != null ? `Densità vera ${fmtIt(hydrometerCorrection(S, T, C), 3)}` : "—"}</p>
      {T != null && T > 40 && <p className="warn">Sopra i 40 °C la misura è poco affidabile: raffredda il campione.</p>}
    </article>
  );
}

function Efficienza() {
  const [og, setOg] = useState("1,050");
  const [l, setL] = useState("20");
  const [rows, setRows] = useState<{ kg: string; pkl: number }[]>([{ kg: "4,5", pkl: 300 }]);
  const O = num(og), L = num(l);
  const ferm = rows.map((r) => ({ kg: num(r.kg) ?? 0, pkl: r.pkl }));
  const e = O != null && L != null ? efficiency(O, L, ferm) : null;
  return (
    <article className="calc">
      <h2>Efficienza d'impianto</h2>
      <Desc>Quanta parte degli zuccheri contenuti nei malti è finita davvero nel mosto. Conoscerla ti permette di adattare qualsiasi ricetta al tuo impianto: con un'efficienza più bassa servono più malti.</Desc>
      <NumberField label="Densità iniziale misurata" value={og} onChange={setOg} />
      <NumberField label="Litri in fermentatore" value={l} onChange={setL} />
      {rows.map((r, i) => (
        <div className="malt-row" key={i}>
          <NumberField label={`Malto ${i + 1} (kg)`} value={r.kg} onChange={(v) => setRows(rows.map((x, j) => (j === i ? { ...x, kg: v } : x)))} />
          <div className="nf">
            <label htmlFor={`tipo-${i}`}>Tipo</label>
            <select id={`tipo-${i}`} value={r.pkl} onChange={(ev) => setRows(rows.map((x, j) => (j === i ? { ...x, pkl: Number(ev.target.value) } : x)))}>
              {MALTS.map(([n, p]) => <option key={n} value={p}>{n}</option>)}
            </select>
          </div>
        </div>
      ))}
      <div className="row-actions">
        <button type="button" onClick={() => setRows([...rows, { kg: "", pkl: 300 }])}>Aggiungi malto</button>
        {rows.length > 1 && <button type="button" onClick={() => setRows(rows.slice(0, -1))}>Togli l'ultimo</button>}
      </div>
      <p className="result">{e != null ? `${fmtIt(e, 0)}%` : "—"}</p>
    </article>
  );
}

function Conversioni() {
  const [sg, setSg] = useState("1,048");
  const [p, setP] = useState("12");
  const [bar, setBar] = useState("1");
  const S = num(sg), P = num(p), B = num(bar);
  return (
    <article className="calc">
      <h2>Conversioni</h2>
      <Desc>Molte ricette e strumenti indicano la densità in gradi Plato invece che come 1,0xx: qui passi dall'una all'altra. E converti i bar in PSI per fusti, manometri e riduttori di pressione.</Desc>
      <NumberField label="Densità → °Plato" value={sg} onChange={setSg} />
      <p className="result small">{S != null && S > 1 ? `${fmtIt(plato(S), 1)} °P` : "—"}</p>
      <NumberField label="°Plato → densità" value={p} onChange={setP} />
      <p className="result small">{P != null && P >= 0 && P < 100 ? fmtIt(sgFromPlato(P), 3) : "—"}</p>
      <NumberField label="bar → PSI" value={bar} onChange={setBar} />
      <p className="result small">{B != null ? `${fmtIt(barToPsi(B), 1)} PSI` : "—"}</p>
    </article>
  );
}

export function Calcolatori() {
  return (
    <section>
      <h1>Calcolatori</h1>
      <p className="lead intro" data-testid="a-cosa-serve">Gli strumenti da tenere aperti sul telefono durante la cotta e all'imbottigliamento: fanno i conti al posto tuo, con le stesse formule del prontuario del libro. Puoi scrivere i numeri con la virgola o con il punto.</p>
      <div className="calcs">
        <Priming />
        <Alcol />
        <Correzione />
        <Efficienza />
        <Conversioni />
      </div>
    </section>
  );
}
