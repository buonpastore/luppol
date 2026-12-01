import QRCode from "qrcode";
import { BRAND, QR_URL, SUBTITLE, TITLE, asset, page } from "../layout";

export async function apertura(): Promise<string[]> {
  const svg = await QRCode.toString(QR_URL, { type: "svg", margin: 0, errorCorrectionLevel: "M", color: { dark: "#000000", light: "#ffffff" } });
  const year = new Date().getFullYear();
  return [
    page(`<div class="frame"></div><h1 class="hand" style="font-size:54pt;line-height:0.95;margin:0">${TITLE}</h1>
      <p class="hand" style="font-size:20pt;margin:0.1in 0 0.15in">${SUBTITLE}</p>
      <img src="${asset("luppolo-bn.png")}" alt="Luppolo" style="width:3in">
      <div class="kicker" style="margin-top:0.25in">${BRAND}</div>
      <div style="margin-top:0.45in;width:2.8in;border-top:1pt solid #111;padding-top:6pt" class="hand"><span style="font-size:15pt">Questo diario appartiene a</span></div>
      <div style="width:2.8in;border-bottom:0.6pt solid #777;height:0.35in"></div>`, { noFolio: true, cls: "title-page" }),

    page(`<div style="margin-top:auto" class="small">
      <p><b>${TITLE}</b> — ${SUBTITLE}</p>
      <p>© ${year} ${BRAND}. Tutti i diritti riservati. Nessuna parte di questo libro può essere riprodotta senza autorizzazione, eccetto le schede per uso personale.</p>
      <p>Contenuti realizzati con l'aiuto dell'intelligenza artificiale e rivisti dall'autore.</p>
      <p>I valori di questo libro sono indicativi. La birra fatta in casa è un hobby per maggiorenni: bevi responsabilmente e non metterti mai alla guida dopo aver bevuto.</p>
      <p>${QR_URL.replace("https://", "")}</p></div>`, { noFolio: true }),

    page(`<h2>Come usare questo diario</h2>
      <p>Questo quaderno nasce da un'idea semplice: la birra migliore è quella che sai rifare. Una cotta riuscita per caso resta un bel ricordo; una cotta riuscita e <b>annotata</b> diventa una ricetta tua, che puoi ripetere, correggere e migliorare. Il diario serve a questo: a non perdere nulla di quello che succede tra il sacco di malto e il bicchiere.</p>
      <h3>1. Prima della cotta</h3>
      <p>Apri una scheda di cotta nuova e compila la <b>pagina sinistra</b> con la ricetta: nome, stile, litri, densità e amaro che vuoi ottenere, poi malti, luppoli e lievito. Calcola i volumi d'acqua e scrivili nella sezione Acqua. Usa la lista di controllo dell'apertura per preparare tutto il giorno prima: la giornata di cotta va molto meglio se non devi cercare niente.</p>
      <h3>2. Durante la giornata di cotta</h3>
      <p>Tieni il diario vicino a te, protetto da un sacchetto trasparente se lavori tra vapori e schizzi. Annota a <b>matita</b> le temperature reali di ogni sosta del mash, il pH, la densità prima della bollitura e i minuti effettivi di ogni aggiunta di luppolo. Non scrivere quello che volevi fare: scrivi quello che hai fatto davvero. Quando misuri la densità segna anche la temperatura del campione, poi correggila con la tabella del prontuario o con l'app. A fine giornata calcola l'efficienza: è il numero che ti dirà come adattare le prossime ricette al tuo impianto.</p>
      <h3>3. Nei giorni della fermentazione</h3>
      <p>Passa alla <b>pagina destra</b> della stessa scheda. Nel diario di fermentazione scrivi data, temperatura e densità ogni volta che controlli, più qualsiasi cosa noti: l'attività del gorgogliatore, il krausen, gli odori. Quando la densità resta uguale per due o tre giorni la fermentazione è finita: scrivi la densità finale, l'attenuazione e il grado alcolico.</p>
      <h3>4. All'imbottigliamento</h3>
      <p>Segna i litri, il metodo di carbonazione, i grammi di zucchero (li trovi nella tabella del priming) e quante bottiglie hai riempito. Sembrano dettagli, ma sono quelli che spiegano, settimane dopo, perché una birra è troppo frizzante o troppo piatta. Annota anche la data: ti servirà per sapere da quanto tempo la birra matura in bottiglia e quando è il momento giusto per assaggiarla.</p>`, { full: true }),

    page(`<h2>Come usare questo diario <span class="muted" style="font-size:10pt">(segue)</span></h2>
      <h3>5. L'assaggio</h3>
      <p>Quando la birra è pronta, assaggiala con calma e compila il riquadro <b>Assaggio</b> in fondo alla pagina destra. Ogni voce ha una linea con tre parole di riferimento: fai una crocetta nel punto che descrive meglio la tua birra. Non esistono risposte giuste: una stout "Pieno" e una pils "Leggero" sono entrambe riuscite. Confronta le crocette con la guida agli stili per capire se sei dove volevi essere. Poi dai un voto, decidi se la rifaresti e scrivi cosa cambieresti: è la riga più importante di tutta la scheda, quella da rileggere prima della prossima cotta.</p>
      <h3>6. Riassaggia nel tempo</h3>
      <p>Molte birre cambiano nelle settimane dopo l'imbottigliamento, e spesso migliorano: le scure e le forti per mesi, le luppolate invece perdono profumo in fretta. Riassaggia la stessa cotta dopo un mese e dopo tre, e aggiungi le impressioni nelle righe di «Cosa cambierei la prossima volta» o nelle note: capirai qual è il momento migliore per bere ogni stile che fai. Per le birre che assaggi in giro Luppol sta preparando un <i>Quaderno di degustazione</i>: le novità le trovi su luppol.it.</p>
      <h3>7. Il resto del diario</h3>
      <p>Il <b>prontuario</b> raccoglie formule e tabelle da consultare durante la cotta. La <b>guida agli stili</b> ti aiuta a progettare una ricetta e a valutare il risultato. Le <b>sei ricette Luppol</b> sono un punto di partenza collaudato. Gli abbinamenti con il cibo e la guida completa agli stili sono nell'app. In fondo trovi l'<b>indice delle cotte</b>: aggiornalo ogni volta che apri una scheda, così ritrovi una birra in pochi secondi anche tra anni.</p>
      <h3>Qualche abitudine che fa la differenza</h3>
      <p><b>Matita e penna.</b> A matita le previsioni, a penna i fatti. <b>Una variabile alla volta.</b> Quando rifai una ricetta cambia una cosa sola e scrivila: solo così saprai cosa ha funzionato. <b>Numera le cotte</b> e scrivi il numero anche sui tappi o sulle etichette: la bottiglia ritrovata in cantina dopo sei mesi ti porterà subito alla sua scheda. <b>Rileggi le vecchie schede</b> prima di ogni cotta: sono il miglior insegnante che hai. <b>Non lasciare righe vuote per pigrizia:</b> anche «non misurato» è un'informazione, perché ti ricorda cosa controllare la volta dopo.</p>`, { full: true }),

    page(`<h2>Prima di cominciare</h2>
      <p>Una premessa importante: <b>in questo diario non spieghiamo come si fa la birra.</b> Non troverai il procedimento passo passo, l'attrezzatura da comprare o le basi della fermentazione: su questo esistono ottimi manuali e corsi, e chi tiene in mano questo quaderno, molto probabilmente, ha già fatto le sue prime cotte.</p>
      <p>Il <i>Diario di cotta</i> è uno <b>strumento di supporto</b> per chi la birra la conosce già e vuole farla meglio: un posto dove annotare ogni cotta con ordine, i numeri e le tabelle da consultare senza cercarli in rete, e una guida per assaggiare e confrontare. Se sei all'inizio, usalo insieme a un buon manuale: le schede ti aiuteranno comunque a imparare dai tuoi errori.</p>
      <h3>L'app gratuita del diario</h3>
      <p>Inquadra il codice con la fotocamera del telefono: si apre l'app di Luppol, gratuita e senza registrazione. Ci trovi i calcolatori del priming, del grado alcolico, dell'efficienza, della correzione della densità e delle conversioni, oltre alla guida agli stili e agli abbinamenti. Usa gli stessi valori di questo libro, ed è comoda da tenere aperta sul telefono mentre lavori: scrivi i numeri, anche con la virgola, e il calcolo è fatto. Il diario resta il posto dove annotare; l'app è la calcolatrice che lo accompagna.</p>
      <div style="width:2.1in;margin:0.2in auto 0.12in">${svg}</div>
      <p class="center" style="font-size:12pt;font-weight:600">${QR_URL.replace("https://", "")}</p>
      <p class="center muted small">Se il codice non funziona, scrivi l'indirizzo nel browser.</p>`, { full: true }),

    page(`<h2>Indice</h2>
      <table><tbody>
      ${[
        ["Prima della cotta: la lista di controllo", "lista"], ["Il prontuario", "prontuario"], ["Guida agli stili", "stili"],
        ["Le schede di cotta", "schede"], ["Sei ricette Luppol", "ricette"], ["Indice delle cotte", "indice-cotte"], ["I miei consigli", "consigli"],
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
