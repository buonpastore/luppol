import { pairings } from "../../../shared/data";
import type { Course } from "../../../shared/types";

const COURSES: [Course, string][] = [["antipasto", "Antipasti"], ["primo", "Primi"], ["secondo", "Secondi"], ["dolce", "Dolci"]];

export function Tavola() {
  return (
    <section>
      <h1>Birra a tavola</h1>
      <p className="lead intro" data-testid="a-cosa-serve">Per scegliere che piatto servire con la tua birra, o quale birra aprire con quello che hai in tavola. Gli stili sono raccolti in famiglie, e per ognuna trovi antipasti, primi, secondi e dolci con il motivo dell'abbinamento: intensità con intensità, aromi che si richiamano, bollicine che puliscono la bocca.</p>
      {pairings.map((p) => (
        <article className="family" key={p.family}>
          <h2>{p.family}</h2>
          <p>{p.intro}</p>
          {COURSES.map(([c, label]) => (
            <div key={c}>
              <h3>{label}</h3>
              <ul className="list">{p.dishes[c].map((d) => <li key={d.name}><b>{d.name}</b> — {d.why}</li>)}</ul>
            </div>
          ))}
        </article>
      ))}
    </section>
  );
}
