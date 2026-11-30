# Diario di cotta per homebrewer all-grain + app di supporto — Progetto

Data: 29 novembre 2026 · Stato: bozza da approvare (rev. 2)

Marchio: **Luppol** · App: **luppol.it** · Titolo: **Diario di cotta — Il quaderno dell'homebrewer**

## Intento e perché

Stefano vuole un'attività che richieda circa **4 ore a settimana** e che renda **nel tempo**, quindi deve
accumularsi e non vendere ore. Fa la birra in casa (all-grain, con due soci, app privata BrewPastore),
cucina e sa costruire app con Claude.

La strada scelta è una **piccola serie di libri su Amazon KDP** per chi fa la birra in casa, in italiano,
più un'**app gratuita di supporto** raggiunta con un QR stampato nel libro.
- **Il libro 1, oggetto di questo progetto,** è per homebrewer esperti (all-grain).
- Il libro 2, per i principianti, verrà dopo con lo stesso impianto.

Perché questa strada:
- In italiano esistono quaderni di *degustazione* della birra, ma praticamente nulla per chi la *produce* in casa (ricerca veloce su Amazon.it, non esaustiva).
- Gran parte dei contenuti esiste già in BrewPastore.
- L'app distingue il libro dai quaderni fatti in serie e porta i lettori in uno spazio di Stefano.

**Successo** = libro pubblicato e in vendita su Amazon.it (e negli store europei), app online raggiungibile dal QR,
il tutto entro circa 3–4 settimane da 4 h. Poi vendite costanti, anche poche, e un impianto riusabile per il libro 2.

## Obiettivi

1. Un libro cartaceo pronto per KDP: PDF dell'interno + PDF della copertina, conformi alle specifiche KDP.
2. Un'app web statica gratuita, in italiano, raggiungibile da un indirizzo stabile stampato come QR.
3. **Un'unica fonte dei dati.** Stili, abbinamenti, frasi e formule vivono in un posto solo e alimentano sia il libro sia l'app.
4. Ricostruire libro e app con un comando, così una correzione costa minuti.

## Non-obiettivi (per ora)

- Ebook / Kindle (un diario da compilare non ha senso in digitale).
- Il libro per principianti (progetto successivo).
- Account, login, salvataggio delle cotte nell'app, abbonamenti, pubblicità nell'app.
- Toccare BrewPastore: resta l'app privata dei soci, e da lì i dati si **copiano**, non si collegano.

## Anti-obiettivi (sarebbe un fallimento anche se "funziona")

- **Valori tecnici sbagliati** (densità, temperature, dosi di priming). Chi fa birra se ne accorge e lascia una recensione negativa.
- Un aspetto "da quaderno generato in serie": impaginazione povera, immagini AI scadenti.
- Pubblicare dati privati di BrewPastore (costi, spese, soci, chat).
- Un QR che un giorno smette di funzionare.

## Vincoli

- **Amazon KDP, cartaceo in bianco e nero**, carta bianca, stampa su richiesta. Font incorporati nel PDF.
  Interno senza abbondanza (bleed). Copertina unica (retro + dorso + fronte) con abbondanza di 0,125″;
  dorso calcolato dal numero di pagine (carta bianca ≈ 0,002252″ per pagina).
  Il testo sul dorso è ammesso solo sopra le 79 pagine.
- Contenuti generati con AI vanno **dichiarati** a KDP.
- Unità metriche e convenzioni già usate in BrewPastore: °C, litri, grammi, densità in SG (1,050), colore in EBC, amaro in IBU, CO₂ in volumi.
- Tempo di Stefano: circa 4 h a settimana, soprattutto **revisione tecnica** e testi personali.
  Costruzione e impaginazione le fa Claude.

## Approcci considerati

| | Approccio | Compromessi |
|---|---|---|
| **A — scelto** | Libro **generato dai dati** con un programma: modelli HTML/CSS di stampa, PDF prodotto da Chromium (Playwright). Copertina generata allo stesso modo. | Una correzione si fa in un punto solo; il libro 2 riusa tutto. I ritocchi grafici passano da Claude, non si trascinano a mano. |
| B | Impaginazione a mano in Canva/Word | Visivo e immediato, ma 130+ pagine a mano, correzioni ripetute e dati del libro e dell'app che si disallineano. |
| C | Interno generato + copertina in Canva | Valido, scartato perché Stefano ha scelto A anche per la copertina. Resta possibile in seguito. |

Stefano ha scelto **A**, copertina compresa.

## Struttura del libro (proposta di Claude, da confermare)

Formato **7″ × 10″ (17,8 × 25,4 cm)**, brossura, circa **145–150 pagine**.
*Scelta di Claude:* questo formato lascia spazio per scrivere a mano, meglio di 6×9, ed è più maneggevole dell'A4.

1. **Apertura (≈ 6 pp.)**: frontespizio, colophon, come usare il diario, **QR all'app**, indice.
2. **Il prontuario (≈ 10 pp.)**: formule (grado alcolico, attenuazione apparente, efficienza d'impianto, calorie),
   tabella del priming per i diversi zuccheri, correzione della densità per temperatura, conversioni (bar/PSI, °P/SG),
   valori di riferimento del pH del mash. Fonte: calcolatori e valori di BrewPastore (Utilities, Evaluation, Water).
3. **Guida agli stili (≈ 24 pp.)**: 47 stili, due per pagina. Per ciascuno: fermentazione, origine, intervalli di densità iniziale e finale, grado alcolico, IBU ed EBC,
   aspetto, aroma, gusto. Fonte: `styleGuide.ts`, ripulito dai doppioni e dagli alias. Con breve storia da `styleStories.ts` dove c'è.
4. **Birra a tavola (≈ 8 pp.)**: abbinamenti per famiglia di stile e portata, con il perché. Fonte: `pairings.ts`.
5. **Le schede di cotta (80 pp.)**: **40 cotte × 2 pagine**. Campi tratti dal log di BrewPastore:
   - *Pagina sinistra, ricetta e giorno di cotta:* n° cotta, data, nome, stile, litri; densità iniziale e finale obiettivo, IBU, EBC;
     tabella malti (nome, kg, %); tabella luppoli (nome, g, minuto/fase); lievito; altri ingredienti;
     acqua (litri di mash e di sparge, pH iniziale, correzioni, pH del mash); fasi del mash (°C × min);
     densità pre-bollitura, minuti di bollitura, temperatura di raffreddamento, densità iniziale misurata, efficienza.
   - *Pagina destra, fermentazione → assaggio:* diario di fermentazione (6 righe: data, °C, densità, note);
     densità finale, attenuazione, grado alcolico; imbottigliamento (data, litri, metodo di carbonazione, zucchero in g, volumi di CO₂, bottiglie da 33 e da 66);
     assaggio (data; aspetto, aroma, gusto, corpo con scala 1–5; voto; "cosa cambierei").
   - In fondo a ogni doppia pagina una **frase** tra curiosità, consigli, storia e proverbi di BrewPastore.
6. **Dieci ricette Luppol (≈ 10–12 pp., una per pagina)**: si parte da una ricerca delle ricette più apprezzate
   dagli homebrewer che le pubblicano online (classifiche e ricette più fatte/votate sulle piattaforme di ricette, ricette vincitrici
   di concorsi). Ognuna viene **riformulata**: si cambiano alcuni ingredienti, si ricalcolano densità iniziale e finale, IBU, EBC e grado alcolico con le formule del prontuario,
   e si scrive un testo originale. Niente nomi di birre commerciali ("clone di…"), niente testi copiati. Le liste di ingredienti non sono protette,
   i testi e i nomi sì. Dove la base è riconoscibile, una riga "ispirata a una ricetta classica di stile X".
   **Stefano rivede ogni ricetta**, e l'ideale è averne provata qualcuna prima dell'uscita.
7. **Chiusura (≈ 6 pp.)**: indice delle cotte compilabile, pagine di note, **"I miei consigli"** (1–2 pp. scritte da Stefano).

*Scelta di Claude:* le 17 **citazioni attribuite** a persone famose non entrano, perché le attribuzioni sono difficili da verificare. Entrano solo curiosità, consigli, storia e proverbi, rivisti.

*Scelta di Claude:* prezzo indicativo **12,99 €**, da verificare con il calcolatore KDP (stima: 4–5 € a copia).
ISBN gratuito di KDP.

## App di supporto (versione base)

Sito statico **senza login e senza database**, in italiano, adatto al telefono.
Contiene:
- **Calcolatori:** priming, grado alcolico e attenuazione, efficienza, correzione della densità per temperatura, conversioni.
- **Guida agli stili** consultabile e filtrabile.
- **Abbinamenti** birra-cibo.
- **Pagina "Il libro"** con il link ad Amazon.

Il codice dei calcolatori si **copia** da BrewPastore e si adatta. Pubblicazione gratuita su GitHub Pages.

## Come è fatto (decisioni di Claude)

- **Un nuovo repository** contiene dati, generatore del libro e app. I dati stanno in file JSON nella cartella `data/`,
  estratti una volta dai file `.ts` di BrewPastore e poi mantenuti lì.
- **Il libro:** modelli HTML + CSS di stampa (`@page`, misure esatte KDP) → PDF con Playwright/Chromium.
  Un controllo automatico verifica dimensioni pagina, numero pagine pari, font incorporati e calcolo del dorso.
- **La copertina:** HTML → PDF con dimensioni calcolate dal numero di pagine; il QR è generato dal programma.
- **L'app:** React + Vite + TypeScript, come BrewPastore, così Stefano ritrova un ambiente noto.

## Decisioni di Stefano

1. **Marchio: Luppol.** Compare in copertina, sul dorso e come editore/autore su KDP.
   Da fare: una ricerca veloce sul web non ha mostrato marchi "Luppol" nel settore birra, ma non basta. Prima della copertina va fatto un controllo sulle banche dati dei marchi (UIBM per l'Italia, EUIPO per l'UE).
2. **Dominio: luppol.it**, da registrare **subito** (≈ 10–15 € l'anno). Il QR punta a `https://luppol.it` (con percorso fisso, es. `/diario`),
   ospitato gratis su GitHub Pages con dominio personalizzato.
3. **Ricette**: niente ricette di Pastorizia, ma dieci ricette Luppol riformulate (vedi sezione 6 del libro).
4. **Titolo**: *Diario di cotta — Il quaderno dell'homebrewer*. "All-grain" esce dal titolo e va tra le parole chiave Amazon e nel sottotitolo/descrizione.

## Lasciato a chi costruisce

Grafica esatta (font, filetti, icone), disposizione fine dei campi nelle schede, testo della descrizione
Amazon e delle parole chiave, struttura interna del codice.

## Aggiunta del 30/11/2026 — schede di degustazione (approvata da Stefano)

- **40 schede di degustazione, due per pagina (20 pagine)**, dopo le schede di cotta e prima delle ricette. Valgono sia per le birre fatte in casa sia per quelle assaggiate altrove: campo "Birrificio / Cotta n°".
- Parametri presi dalla sezione Degustazioni di BrewPastore. Voto da 1 a 5 stelle, data, temperatura di servizio. Scale con crocetta e tre parole di riferimento: Aspetto (Limpida · Velata · Torbida), Schiuma (Scarsa · Persistente · Cremosa), Gusto (Secco · Equilibrato · Dolce), Amaro (Basso · Medio · Alto), Corpo (Leggero · Medio · Pieno), Bollicine (Poche · Giuste · Tante), Finale (Corto · Medio · Lungo). Aroma a caselle (Luppolato, Maltato, Fruttato, Speziato) + note. Poi Abbinamenti e Note generali.
- Le stesse scale sostituiscono la tabella 1–5 nel riquadro "Assaggio" delle schede di cotta.
- Le schede di degustazione sono citate in copertina (fronte e retro), in "Come usare questo diario", nell'indice, nell'app (pagina del libro) e nelle parole chiave KDP.
- Il libro passa a **166 pagine**.

## Revisione del 30/11/2026: prezzo 9,99 € e 110 pagine (decisa da Stefano)

- Prezzo **9,99 €** per tutti i libri della serie. Per restare nella stampa a costo fisso di KDP (formato grande: 2,48 € fino a 110 pagine), il Diario di cotta deve avere **al massimo 110 pagine**.
- Le **schede di degustazione** escono da questo libro e diventano un libro a sé (*Quaderno di degustazione*, in preparazione). Le scale di assaggio restano nel riquadro Assaggio delle schede di cotta. Esce anche **Birra a tavola**, che passa al quaderno di degustazione e resta nell'app.
- **30 schede di cotta**, **guida agli stili compatta** (pagina introduttiva + 4 stili per pagina; storia e abbinamenti nell'app), **6 ricette** su 10 (le altre restano nei dati), **glossario in una pagina**, indice delle cotte in una pagina.
- Risultato: **108 pagine**, stampa 2,48 €, compenso circa 3,28 € a copia su Amazon.it.
- Serie prevista: Diario di cotta, Quaderno di degustazione (formato tascabile 6×9, ≤110 pagine), Diario per principianti.
