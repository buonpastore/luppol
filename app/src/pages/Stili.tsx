import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fmtIt } from "../../../shared/formulas";
import { pairings, styles } from "../../../shared/data";
import type { Range } from "../../../shared/types";

const r = (x: Range | undefined, d: number) => (x ? `${fmtIt(x[0], d)}–${fmtIt(x[1], d)}` : "—");
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

export function Stili() {
  const [q, setQ] = useState("");
  const list = useMemo(
    () => [...styles].sort((a, b) => a.name.localeCompare(b.name, "it")).filter((s) => norm(`${s.name} ${s.origin} ${s.ferm}`).includes(norm(q))),
    [q],
  );
  return (
    <section>
      <h1>Guida agli stili</h1>
      <p className="lead intro" data-testid="a-cosa-serve">La carta d'identità di 47 stili di birra: densità iniziale e finale, grado alcolico, amaro, colore e bollicine, più com'è la birra nel bicchiere. Ti serve per progettare una ricetta, per capire se la tua birra è "in stile" o per scegliere cosa brassare la prossima volta.</p>
      <div className="nf">
        <label htmlFor="cerca">Cerca uno stile</label>
        <input id="cerca" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Per esempio: IPA, Belgio, lager" />
      </div>
      <ul className="style-list">
        {list.map((s) => (
          <li key={s.id} data-testid="stile">
            <Link to={`/stili/${s.id}`}><b>{s.name}</b><span>{s.origin} · {r(s.abv, 1)}% · {r(s.ibu, 0)} IBU</span></Link>
          </li>
        ))}
      </ul>
      {list.length === 0 && <p>Nessuno stile trovato.</p>}
    </section>
  );
}

export function Stile() {
  const { id } = useParams();
  const s = styles.find((x) => x.id === id);
  if (!s) return <section><h1>Stile non trovato</h1><Link to="/stili">Torna alla guida</Link></section>;
  const p = pairings.find((x) => x.family === s.pairingFamily);
  return (
    <section>
      <p className="kicker">{s.ferm} · {s.origin}</p>
      <h1>{s.name}</h1>
      <p className="intro small" data-testid="a-cosa-serve">Gli intervalli qui sotto sono quelli tipici dello stile. <b>OG</b> e <b>FG</b> sono la densità prima e dopo la fermentazione, <b>IBU</b> misura l'amaro, <b>EBC</b> il colore (più alto è più scura) e <b>CO₂ vol</b> quante bollicine. Confrontali con le misure della tua cotta.</p>
      <dl className="stats">
        <div><dt>OG</dt><dd>{r(s.og, 3)}</dd></div><div><dt>FG</dt><dd>{r(s.fg, 3)}</dd></div>
        <div><dt>Alcol %</dt><dd>{r(s.abv, 1)}</dd></div><div><dt>IBU</dt><dd>{r(s.ibu, 0)}</dd></div>
        <div><dt>EBC</dt><dd>{r(s.ebc, 0)}</dd></div><div><dt>CO₂ vol</dt><dd>{r(s.co2, 1)}</dd></div>
      </dl>
      <p><b>Aspetto.</b> {s.look}</p>
      <p><b>Aroma.</b> {s.aroma}</p>
      <p><b>Gusto.</b> {s.taste}</p>
      {s.story && <p className="story">{s.story}</p>}
      {p && (
        <>
          <h2>A tavola</h2>
          <p>{p.intro}</p>
          <ul className="list">
            {Object.values(p.dishes).flat().map((d) => <li key={d.name}><b>{d.name}</b> — {d.why}</li>)}
          </ul>
        </>
      )}
      <p><Link to="/stili">← Tutti gli stili</Link></p>
    </section>
  );
}
