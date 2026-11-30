/** Link alla pagina Amazon del libro: da compilare dopo la pubblicazione. */
export const AMAZON_URL = "";

export function Libro() {
  return (
    <section>
      <h1>Il libro</h1>
      <p className="lead intro" data-testid="a-cosa-serve"><em>Diario di cotta — Il quaderno dell'homebrewer</em> è il diario cartaceo per chi fa birra all-grain: 30 schede di cotta e tutto quello che serve consultare durante la cotta.</p>
      <ul className="list">
        <li>30 schede di cotta su due pagine: ricetta, giornata di cotta, fermentazione, imbottigliamento e assaggio</li>
        <li>Prontuario con formule, priming, correzione della densità, pH, malti e lieviti</li>
        <li>Guida a 47 stili</li>
        <li>6 ricette Luppol pronte da brassare</li>
      </ul>
      <h2>In preparazione</h2>
      <p>Nella stessa collana: il <em>Quaderno di degustazione</em>, per annotare ogni birra che assaggi, e un diario per chi inizia a fare birra in casa.</p>
      {AMAZON_URL ? <a className="button" href={AMAZON_URL} rel="noopener">Acquista su Amazon</a> : <p className="button disabled">Presto su Amazon</p>}
    </section>
  );
}
