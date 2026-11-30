import { blankTable, lines, page } from "../layout";
import { SCHEDE } from "./schede";

export function chiusura(): string[] {
  const idx = (from: number, to: number, first: boolean) =>
    page(`${first ? '<a id="indice-cotte"></a>' : ""}<h2>Indice delle cotte${first ? "" : ' <span class="muted" style="font-size:10pt">(segue)</span>'}</h2>
      <table><thead><tr><th style="width:0.4in">N°</th><th>Nome</th><th style="width:1.1in">Stile</th><th style="width:0.8in">Data</th><th style="width:0.55in">Voto</th></tr></thead>
      <tbody>${Array.from({ length: to - from + 1 }, (_, i) => `<tr><td>${from + i}</td><td></td><td></td><td></td><td></td></tr>`).join("")}</tbody></table>`);
  return [
    idx(1, SCHEDE / 2, true),
    idx(SCHEDE / 2 + 1, SCHEDE, false),
    page(`<a id="consigli"></a><h2>I miei consigli</h2>
      <!-- TESTO DI STEFANO -->
      <p class="kicker">BOZZA — da sostituire con il testo dell'autore</p>
      <h3>La sanificazione viene prima di tutto</h3>
      <p>La maggior parte delle birre venute male che ho assaggiato non aveva una ricetta sbagliata: aveva un tubo non sanificato. Tutto quello che tocca il mosto dopo il raffreddamento va sanificato, sempre.</p>
      <h3>La temperatura di fermentazione conta più della ricetta</h3>
      <p>Due gradi in più nei primi tre giorni possono trasformare una ale pulita in una birra che sa di solvente. Se puoi investire in una cosa sola, investi nel controllo della temperatura.</p>
      <h3>Annota tutto, anche gli errori</h3>
      <p>Il diario serve soprattutto quando le cose vanno storte: è lì che si impara.</p>`),
    page(`<h2>I miei consigli <span class="muted" style="font-size:10pt">(segue)</span></h2>
      <!-- TESTO DI STEFANO -->
      <p class="kicker">BOZZA — da sostituire con il testo dell'autore</p>
      <h3>Pazienza in bottiglia</h3>
      <p>Due settimane a temperatura ambiente per la carbonazione, poi almeno qualche giorno in frigo. Le birre forti e scure migliorano per mesi.</p>
      <h3>Una variabile alla volta</h3>
      <p>Quando rifai una ricetta, cambia una sola cosa: solo così capisci cosa ha fatto la differenza.</p>
      ${lines(14)}`),
    page(`<a id="note"></a><h2>Note</h2>${lines(30)}`),
    page(`<h2>Note</h2>${lines(30)}`),
  ];
}
