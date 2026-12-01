# Luppol: Diario di cotta + app luppol.it

Il libro *Diario di cotta. Il quaderno dell'homebrewer* (Amazon KDP, cartaceo 7×10, bianco e nero, 108 pagine)
e l'app gratuita che lo accompagna (luppol.it) nascono dagli **stessi dati**.
Si corregge un valore in un punto solo e cambiano entrambi.

## Cosa c'è dentro

| Cartella | Contenuto |
|---|---|
| `data/` | Stili, abbinamenti, frasi e ricette in JSON: la fonte di tutto |
| `shared/` | Formule di birrificazione e calcolo delle ricette (con test) |
| `book/` | Generatore del libro: pagine, PDF dell'interno e copertina |
| `app/` | App web React + Vite |
| `docs/` | Progetto, piano di lavoro, fonti delle ricette |
| `scripts/` | Estrazione dati da BrewPastore, anteprime, postbuild dell'app |

## Grafica (stile acquerello)

Le immagini stanno in `assets/grafica/`. L'illustrazione attuale (`copertina-diario-provvisoria.webp`, 1086×1448 px) è **provvisoria**: per la stampa serve la versione ad alta risoluzione. Quando arriva:

```bash
python3 -I scripts/ritaglia-luppolo.py assets/grafica/NUOVO-FILE assets/grafica copertina-diario X0 Y0 X1 Y1
```

Ritaglia titolo e luppolo togliendo lo sfondo carta: le coordinate sono il rettangolo dentro la cornice disegnata. Poi rifai lo stesso per il solo luppolo (`luppolo`), lancia `python3 -I scripts/immagini-app.py` per le immagini dell'app e `npm run book` per il libro.

## Comandi

Una volta sola, dopo aver scaricato il progetto:

```bash
npm install
```

Su un computer nuovo, per i comandi che usano il browser (libro e test), installa anche Chromium:

```bash
npx playwright install chromium
```

Tutti i test:

```bash
npm test
```

Il libro: crea `out/interno.pdf` e `out/copertina.pdf`:

```bash
npm run book
```

L'app sul tuo computer, su http://localhost:5173:

```bash
npm run app:dev
```

Per guardare alcune pagine del libro come immagini (esempio: pagine 1, 50 e 51):

```bash
node scripts/anteprime.mjs out/interno.html out/anteprime 1 50 51
```

Il build **si ferma** se un testo esce dalla pagina e ti dice quale pagina. In quel caso accorcia il testo nel file JSON o nella sezione.

## Le cose da fare per te, in ordine

### Fase 1: provare tutto gratis su GitHub (senza dominio)
- [ ] Unire il ramo `diario-di-cotta` in `main`: il workflow pubblica l'app a ogni modifica di `main`.
- [ ] Su GitHub: **Settings → Pages → Source: GitHub Actions**.
- [ ] Aspettare che finisca il workflow (scheda **Actions**, pallino verde), poi aprire **https://buonpastore.github.io/luppol/diario**: è l'app di prova, uguale a quella definitiva.
- [ ] Il QR del libro punta già a luppol.it, quindi durante la prova **non funziona ancora**: è normale.

### Fase 2: quando sei soddisfatto, prima di pubblicare il libro
- [ ] **Controllare il marchio "Luppol"**. Il modo più semplice è [TMview](https://www.tmdn.org/tmview/), che cerca in un colpo solo nei registri italiano, europeo e di molti altri paesi. In alternativa c'è la [banca dati UIBM](https://www.uibm.gov.it/bancadati/) (sezione Marchi). Se il nome è già registrato nel settore birra o editoria, scegline un altro: va cambiato in un solo punto (`book/layout.ts`).
- [ ] **Registrare il dominio `luppol.it`** (Aruba, Register.it, OVH…: circa 10–15 € l'anno). Va fatto **prima di caricare il libro su Amazon**, perché il QR stampato punta lì.
- [ ] Su GitHub: **Settings → Pages → Custom domain: `luppol.it`**.
- [ ] Dal pannello del registrar, impostare i DNS:
  - quattro record **A** per `luppol.it`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
  - record **CNAME** per `www`: `buonpastore.github.io`
- [ ] Su GitHub: **Settings → Secrets and variables → Actions → Variables → New variable**, nome `LUPPOL_BASE`, valore `/`. Poi in **Actions** rilanciare l'ultimo workflow (**Re-run all jobs**).
- [ ] Quando GitHub lo permette (può volerci fino a un giorno), spuntare **Enforce HTTPS**.
- [ ] Aprire **https://luppol.it/diario** dal telefono e inquadrare il QR del PDF per controllare che si apra.

### Rivedere i contenuti
- [ ] **Le 10 ricette** (`data/recipes.json`, fonti in `docs/research/ricette-fonti.md`): dosi, temperature, lieviti. Meglio brassarne 2–3 prima dell'uscita.
- [ ] **Il prontuario** (`book/sections/prontuario.ts`): formule, tabelle, pH, sali.
- [ ] **Le 40 frasi** in fondo alle schede: sono le prime 40 di `data/quotes.json`. Controllare in particolare la n° 6 (crescita del luppolo "fino a 30 cm al giorno": le fonti danno cifre diverse) e la n° 37 ("Il banana" → "Il sentore di banana").
- [ ] **Rileggere "I miei consigli"** (`book/sections/chiusura.ts`): due pagine scritte da Claude, da personalizzare con la tua esperienza.
- [ ] Sfogliare tutto `out/interno.pdf`.

### Pubblicare su Amazon KDP (kdp.amazon.com)
- [ ] Nuovo **libro cartaceo**. Titolo `Diario di cotta`, sottotitolo `Il quaderno dell'homebrewer`, autore/editore `Luppol`, lingua italiano.
- [ ] **Parole chiave** (7): `birra fatta in casa`, `homebrewing`, `all grain`, `quaderno ricette birra`, `diario homebrewing`, `regalo birraio`, `birra artigianale`.
- [ ] Facoltativo: nel sottotitolo KDP puoi scrivere *Il quaderno dell'homebrewer: 30 schede di cotta, prontuario e ricette*, che aiuta nelle ricerche (in copertina resta il sottotitolo breve).
- [ ] **Categorie** (KDP ne propone una lista: scegli le più vicine), per esempio *Cooking / Beverages / Beer* e una categoria hobby/fai da te.
- [ ] **ISBN** gratuito di KDP.
- [ ] Stampa: **bianco e nero, carta crema, 7 × 10 in (17,78 × 25,4 cm), senza abbondanza**; copertina **opaca**.
- [ ] Caricare `out/interno.pdf` come manoscritto e `out/copertina.pdf` come copertina, poi controllare l'anteprima di KDP.
- [ ] Alla domanda sui contenuti generati con AI rispondere **sì**: testi e ricette sono stati scritti con l'aiuto dell'AI.
- [ ] **Prezzo: 9,99 €.** Con 108 pagine (sotto le 110) la stampa costa la sola quota fissa di 2,48 €: a te restano circa 3,28 € a copia su Amazon.it. Il libro deve restare **sotto le 110 pagine**: il test `tests/book-sections.test.ts` lo controlla.
- [ ] Ordinare una **copia di prova** prima di rendere il libro pubblico.
- [ ] Dopo la pubblicazione, mettere il link Amazon in `app/src/pages/Libro.tsx` (`AMAZON_URL`).

## Aggiornare i dati da BrewPastore

I dati di stili, abbinamenti e frasi sono stati copiati una volta da BrewPastore, che **non viene modificato**. Per ricopiarli:

```bash
npx tsx scripts/extract-brewpastore.ts ../percorso/di/brewpastore
```
