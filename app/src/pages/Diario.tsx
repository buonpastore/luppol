import { Link } from "react-router-dom";

export function Diario() {
  return (
    <section>
      <img className="hero-hop" src={`${import.meta.env.BASE_URL}luppolo.png`} alt="Luppolo" width={220} height={215} />
      <p className="kicker">L'app del libro</p>
      <h1>Diario di cotta</h1>
      <p className="lead">Benvenuto! Questa è l'app gratuita che accompagna il quaderno <em>Diario di cotta</em> di Luppol: niente registrazione, solo gli strumenti che servono durante la cotta.</p>
      <div className="cards">
        <Link className="card" to="/calcolatori"><b>Calcolatori</b><span>Priming, grado alcolico, correzione della densità, efficienza e conversioni.</span></Link>
        <Link className="card" to="/stili"><b>Guida agli stili</b><span>47 stili con densità, alcol, amaro, colore e carbonazione.</span></Link>
        <Link className="card" to="/tavola"><b>Birra a tavola</b><span>Gli abbinamenti per famiglia di stile, portata per portata.</span></Link>
        <Link className="card" to="/libro"><b>Il libro</b><span>30 schede di cotta, prontuario, guida agli stili e 6 ricette Luppol.</span></Link>
      </div>
    </section>
  );
}
