import QRCode from "qrcode";
import { BRAND, QR_URL, SUBTITLE, TITLE, page } from "../layout";
import { hopSvg } from "../../shared/hop";

export async function apertura(): Promise<string[]> {
  const svg = await QRCode.toString(QR_URL, { type: "svg", margin: 0, errorCorrectionLevel: "M", color: { dark: "#000000", light: "#ffffff" } });
  const year = new Date().getFullYear();
  return [
    page(`<div style="margin-bottom:0.25in">${hopSvg(1.3, "#111", "#fff")}</div><div class="kicker">${BRAND}</div><h1 style="font-size:34pt;margin-top:0.2in">${TITLE}</h1>
      <p style="font-size:13pt">${SUBTITLE}</p>
      <div style="margin-top:0.8in;width:2.6in;border-top:1pt solid #111;padding-top:8pt" class="small">Questo diario appartiene a</div>
      <div style="width:2.6in;border-bottom:0.6pt solid #777;height:0.35in"></div>`, { noFolio: true, cls: "title-page" }),

    page(`<div style="margin-top:auto" class="small">
      <p><b>${TITLE}</b> — ${SUBTITLE}</p>
      <p>© ${year} ${BRAND}. Tutti i diritti riservati. Nessuna parte di questo libro può essere riprodotta senza autorizzazione, eccetto le schede per uso personale.</p>
      <p>Contenuti realizzati con l'aiuto dell'intelligenza artificiale e rivisti dall'autore.</p>
      <p>I valori di questo libro sono indicativi. La birra fatta in casa è un hobby per maggiorenni: bevi responsabilmente e non metterti mai alla guida dopo aver bevuto.</p>
      <p>${QR_URL.replace("https://", "")}</p></div>`, { noFolio: true }),

    page(`<h2>Come usare questo diario</h2>
      <p>Questo quaderno è pensato per chi fa birra all-grain e vuole ricordarsi tutto: cosa ha messo nel mosto, cosa è successo in fermentazione e com'è venuta la birra nel bicchiere. È quella memoria che trasforma una buona cotta in una cotta ripetibile.</p>
      <h3>Le schede di cotta</h3>
      <p>Ogni cotta ha due pagine affiancate. A sinistra la <b>ricetta e la giornata di cotta</b>: malti, luppoli, acqua, mash, bollitura e densità. A destra il <b>dopo</b>: il diario di fermentazione, l'imbottigliamento e l'assaggio. Ci sono 40 schede: abbastanza per anni di cotte.</p>
      <h3>Le schede di degustazione</h3>
      <p>Dopo le schede di cotta trovi 40 schede di degustazione, due per pagina: per le tue birre e per quelle che assaggi in giro. Segni con una crocetta aspetto, schiuma, gusto, amaro, corpo, bollicine e finale, le stesse voci del riquadro di assaggio delle schede di cotta.</p>
      <h3>Il prontuario</h3>
      <p>Formule, tabelle del priming, correzione della densità e conversioni: tutto quello che serve consultare durante la cotta, senza cercare in rete con le mani bagnate.</p>
      <h3>Guida agli stili e birra a tavola</h3>
      <p>Per ogni stile trovi gli intervalli di densità, grado alcolico, amaro e colore, insieme a una descrizione di aspetto, aroma e gusto. Poi gli abbinamenti con il cibo, portata per portata.</p>
      <h3>Dieci ricette Luppol</h3>
      <p>Dieci ricette collaudate su 20 litri, pronte da provare o da usare come punto di partenza.</p>
      <h3>Consigli</h3>
      <p>Scrivi a matita le misure che potresti correggere, e a penna quello che hai fatto davvero. Annota sempre la temperatura del campione quando misuri la densità: poi la correggi con la tabella del prontuario.</p>`),

    page(`<h2>L'app gratuita del diario</h2>
      <p>Inquadra il codice con il telefono: si apre l'app di Luppol, gratuita e senza registrazione. Ci trovi i calcolatori del priming, del grado alcolico, dell'efficienza e della correzione della densità, oltre alla guida agli stili e agli abbinamenti, sempre in tasca durante la cotta.</p>
      <div style="width:2.4in;margin:0.35in auto 0.15in">${svg}</div>
      <p class="center" style="font-size:12pt;font-weight:600">${QR_URL.replace("https://", "")}</p>
      <p class="center muted small">Se il codice non funziona, scrivi l'indirizzo nel browser.</p>`),

    page(`<h2>Indice</h2>
      <table><tbody>
      ${[
        ["Prima della cotta: la lista di controllo", "lista"], ["Il prontuario", "prontuario"], ["Guida agli stili", "stili"],
        ["Birra a tavola", "tavola"], ["Le schede di cotta", "schede"], ["Le schede di degustazione", "degustazioni"], ["Dieci ricette Luppol", "ricette"],
        ["Indice delle cotte", "indice-cotte"], ["I miei consigli", "consigli"], ["Note", "note"],
      ].map(([t, k]) => `<tr><td>${t}</td><td class="n">{{TOC:${k}}}</td></tr>`).join("")}
      </tbody></table>`),

    page(`<a id="lista"></a><h2>Prima della cotta: la lista di controllo</h2>
      <p class="muted">Il giorno prima e la mattina stessa. Spunta man mano.</p>
      <table><tbody>${[
        "Ricetta scritta sulla scheda, con i volumi d'acqua calcolati",
        "Malti macinati (o mulino pronto) e pesati",
        "Luppoli pesati e divisi per tempo di aggiunta",
        "Lievito controllato: data di scadenza, eventuale starter pronto",
        "Acqua: trattamento per il cloro, sali e acidi pesati",
        "Densimetro o rifrattometro, termometro e pHmetro tarati",
        "Pentole, tubi, valvole e guarnizioni puliti",
        "Fermentatore, gorgogliatore e tappo lavati e sanificati",
        "Sanificante pronto in uno spruzzino",
        "Sistema di raffreddamento collegato e provato",
        "Gas o resistenze controllati, prolunga, timer",
        "Scheda di cotta e matita a portata di mano",
      ].map((t) => `<tr><td style="width:0.3in"><span style="display:inline-block;width:9pt;height:9pt;border:0.8pt solid #111"></span></td><td>${t}</td></tr>`).join("")}</tbody></table>`),
  ];
}
