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
      <p>Dopo tante cotte, alcune riuscite e altre da dimenticare, queste sono le cose che vorrei aver saputo subito. Nessuna è un segreto: sono abitudini. Ma sono le abitudini, più delle ricette, a fare la differenza tra una birra buona per caso e una birra buona sempre.</p>
      <h3>1. La sanificazione viene prima di tutto</h3>
      <p>La maggior parte delle birre venute male non ha una ricetta sbagliata: ha un tubo, un rubinetto o un cucchiaio non sanificato. Pulire toglie lo sporco, sanificare elimina i microrganismi: servono entrambe le cose. Tutto quello che tocca il mosto dopo il raffreddamento va sanificato, sempre, anche se "era pulito".</p>
      <h3>2. La temperatura di fermentazione conta più della ricetta</h3>
      <p>Due o tre gradi in più nei primi tre giorni possono trasformare una ale pulita in una birra che sa di solvente o di banana. Misura la temperatura della birra, non della stanza: durante la fermentazione tumultuosa il mosto è più caldo dell'ambiente. Se puoi investire in una cosa sola, investi nel controllo della temperatura.</p>
      <h3>3. Il lievito va trattato bene</h3>
      <p>Usane abbastanza, controlla la data, inocula alla temperatura giusta e dagli ossigeno all'inizio, agitando bene il mosto raffreddato. Un lievito sano lavora in fretta, pulisce i difetti e finisce il lavoro. Un lievito stressato lascia la birra dolce e piena di sapori strani.</p>
      <h3>4. Semplice è meglio</h3>
      <p>Le prime ricette con otto malti e sei luppoli diversi sono una tentazione, ma è difficile capire chi fa cosa. Due o tre malti e uno o due luppoli bastano per birre eccellenti. Prova ogni tanto una ricetta SMaSH, un malto e un luppolo: è il modo più veloce per imparare a riconoscere gli ingredienti.</p>
      <h3>5. Una variabile alla volta</h3>
      <p>Quando rifai una ricetta cambia una sola cosa, e scrivila nella scheda. Se cambi malto, lievito e temperatura insieme non saprai mai cosa ha reso la birra migliore, o peggiore.</p>`, { full: true }),
    page(`<h2>I miei consigli <span class="muted" style="font-size:10pt">(segue)</span></h2>
      <h3>6. Pazienza in bottiglia</h3>
      <p>La fretta è il difetto più comune. Lascia finire la fermentazione anche se il gorgogliatore si è calmato: conferma con la densità stabile per due o tre giorni. Dopo l'imbottigliamento servono almeno due settimane a 18–22 °C per la carbonazione, poi qualche giorno in frigo. Le birre forti e scure migliorano per mesi: tienine sempre qualche bottiglia da parte e riassaggiala.</p>
      <h3>7. L'ossigeno è amico solo all'inizio</h3>
      <p>Prima della fermentazione il lievito ha bisogno di ossigeno; dopo, l'ossigeno rovina la birra, soprattutto le IPA, che perdono profumo e prendono sapore di cartone. Travasa piano, con il tubo sul fondo, riempi bene le bottiglie e non lasciare la birra finita esposta all'aria.</p>
      <h3>8. Conosci il tuo impianto</h3>
      <p>Ogni impianto ha la sua efficienza, le sue perdite e le sue manie. Dopo cinque o sei cotte annotate avrai i tuoi numeri: usali per adattare qualsiasi ricetta, invece di sperare che i valori degli altri vadano bene anche per te.</p>
      <h3>9. Assaggia con metodo</h3>
      <p>Assaggia la tua birra come se l'avesse fatta qualcun altro: bicchiere pulito, temperatura giusta, scheda di degustazione davanti. E falla assaggiare ad altri, possibilmente senza dire che è tua: i complimenti degli amici fanno piacere, ma le critiche sincere fanno crescere.</p>
      <h3>10. Divertiti, e condividi</h3>
      <p>La birra fatta in casa è un hobby: se diventa un'ansia hai sbagliato qualcosa. Fai cotte con gli amici, scambia bottiglie, iscriviti a un concorso per avere un giudizio esperto, entra in un'associazione o in un gruppo di homebrewer della tua zona. Si impara moltissimo, e la birra condivisa è sempre più buona.</p>
      <h3>11. I numeri servono, ma non sono la birra</h3>
      <p>Misura tutto quello che puoi e scrivilo, ma ricorda che l'ultima parola spetta al bicchiere. Una birra fuori dagli intervalli dello stile può essere buonissima, e una perfetta sulla carta può non piacerti affatto. Il diario serve proprio a questo: a capire cosa piace a te.</p>`, { full: true }),
    page(`<a id="note"></a><h2>Note</h2>${lines(30)}`),
    page(`<h2>Note</h2>${lines(30)}`),
  ];
}
