/** Link alla pagina Amazon del libro: da compilare dopo la pubblicazione. */
export const AMAZON_URL = "";

export function Libro() {
  return (
    <section>
      <h1>Il libro</h1>
      <p className="lead intro" data-testid="a-cosa-serve"><em>Diario di cotta — Il quaderno dell'homebrewer</em> è il diario cartaceo per chi fa birra all-grain: schede di cotta, schede di degustazione e tutto quello che serve consultare durante la cotta.</p>
      <ul className="list">
        <li>40 schede di cotta su due pagine: ricetta, giornata di cotta, fermentazione, imbottigliamento e assaggio</li>
        <li>40 schede di degustazione, due per pagina, per le tue birre e per quelle che assaggi in giro</li>
        <li>Prontuario con formule, priming, correzione della densità, pH, malti e lieviti</li>
        <li>Guida a 47 stili e abbinamenti con il cibo</li>
        <li>10 ricette Luppol pronte da brassare</li>
      </ul>
      {AMAZON_URL ? <a className="button" href={AMAZON_URL} rel="noopener">Acquista su Amazon</a> : <p className="button disabled">Presto su Amazon</p>}
    </section>
  );
}
