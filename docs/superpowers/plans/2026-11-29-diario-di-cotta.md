# Diario di cotta (libro 1) + app luppol.it — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Generare dai dati i PDF KDP (interno + copertina) di *Diario di cotta — Il quaderno dell'homebrewer* e l'app statica gratuita su luppol.it, entrambi dalla stessa fonte dati.

**Architecture:** Un solo repository (`/home/user/luppol`). Dati in `data/*.json`; formule e calcolo ricette in `shared/` (TypeScript puro, testato); il libro è HTML generato da funzioni TS in `book/`, con una `<div class="page">` per ogni pagina fisica, stampato in PDF da Playwright/Chromium; l'app è React + Vite in `app/`, che importa `shared/` e `data/`.

**Tech Stack:** Node 22, TypeScript 5.6, Vitest, tsx, Playwright (già installato: `require('playwright')`, niente `playwright install`), pdf-lib (lettura PDF nei controlli), qrcode, @fontsource (font open source da incorporare), React 18 + Vite 5 + react-router-dom 6.

**Spec:** `docs/superpowers/specs/2026-11-29-diario-di-cotta-esperti-design.md`

## Global Constraints

- Tutto il testo per l'utente è in **italiano**; numeri con virgola decimale (`toLocaleString("it-IT")`), densità a 3 decimali (`1,050`).
- Unità: °C, litri, grammi/kg, densità SG, colore **EBC**, amaro **IBU**, CO₂ in **volumi**.
- Marchio **Luppol**; titolo **Diario di cotta**; sottotitolo **Il quaderno dell'homebrewer**. "all-grain" non compare nel titolo.
- Trim **7″ × 10″**, interno bianco e nero, **senza bleed**, margini: interno (lato rilegatura) ≥ 0,5″ (per 151–300 pp. KDP chiede 0,5″), esterno/alto/basso ≥ 0,375″ → usare **interno 0,625″, altri 0,5″**.
- Pagine totali **pari**, obiettivo **145–156**.
- Copertina: abbondanza **0,125″** per lato; dorso = `pagine × 0,002252″`; testo sul dorso **solo se pagine > 79**.
- QR → **`https://luppol.it/diario`** (indirizzo che non deve cambiare mai).
- Nessun dato privato di BrewPastore (costi, spese, soci, chat, ricette di Pastorizia). BrewPastore è **sola lettura**: si copiano dati, non si modifica né si importa a runtime.
- Le 17 frasi della categoria **citazione** e le **battute** non entrano; entrano **curiosita, consiglio, storia, proverbio**.
- Nessun nome di birra commerciale nelle ricette Luppol; testi originali.
- Font incorporati nel PDF.

## Review Focus

1. **Testo che sborda dalla pagina** (descrizioni di stile lunghe, nomi di ricetta lunghi): in stampa viene tagliato senza avvisi → il build deve fallire se un `.page` ha `scrollHeight > clientHeight`. Test in Task 6.
2. **Numeri scritti all'italiana nell'app** (`1,050`, `20,5`): devono essere letti come numeri, non come `NaN` → `parseIt()` in Task 1, usato da tutti i campi dell'app in Task 8.
3. **Il QR apre `/diario` direttamente**: su GitHub Pages una rotta solo-client dà 404 → il build deve produrre `dist/diario/index.html`. Test in Task 8.
4. **Valori impossibili** (FG ≥ OG, temperatura di priming alta, litri 0): niente ABV negativi o grammi negativi → `null` o `0`. Test in Task 1.
5. **Dominio personalizzato perso al deploy**: senza `CNAME` nella build GitHub Pages scollega luppol.it → `dist/CNAME` contiene `luppol.it`. Test in Task 9.

---

## File Structure

```
package.json, tsconfig.json, vitest.config.ts
data/styles.json        47 stili (StyleEntry[])
data/pairings.json      abbinamenti (Pairing[])
data/quotes.json        frasi ammesse (Quote[])
data/recipes.json       10 ricette Luppol (Recipe[])
shared/types.ts         tipi dei dati
shared/formulas.ts      formule di birrificazione + parseIt/fmtIt
shared/recipeCalc.ts    OG/FG/ABV/IBU/EBC di una ricetta
shared/data.ts          import tipizzati dei JSON
scripts/extract-brewpastore.ts   estrazione una tantum da BrewPastore
docs/research/ricette-fonti.md   ricerca delle ricette di partenza
book/kdp.ts             misure KDP (dorso, copertina)
book/layout.ts          page(), css di stampa, font
book/sections/*.ts      una funzione per sezione → string[] di pagine
book/build.ts           assembla interno.html, stampa out/interno.pdf, controlli
book/cover.ts           out/copertina.pdf
app/                    app Vite (index.html, src/…)
tests/*.test.ts
.github/workflows/pages.yml
```

---

### Task 1: Progetto base e formule

**Files:**
- Create: `package.json`, `tsconfig.json`, `vitest.config.ts`, `.gitignore` (`node_modules`, `out`, `dist`), `shared/formulas.ts`
- Test: `tests/formulas.test.ts`

**Interfaces:**
- Produces (`shared/formulas.ts`):
  - `parseIt(s: string): number | null`: accetta `"1,050"`, `"1.050"`, `" 20,5 "`; stringa vuota o non numerica → `null`
  - `fmtIt(n: number, decimals: number): string`
  - `abv(og: number, fg: number): number | null`: `(og−fg)×131.25`; `fg >= og` → `null`
  - `apparentAttenuation(og: number, fg: number): number | null`: `(og−fg)/(og−1)×100`
  - `plato(sg: number): number`: `259 − 259/sg`; `sgFromPlato(p: number): number`: `259/(259−p)`
  - `residualCo2(tempC: number): number`: `3.0378 − 0.050062·F + 0.00026555·F²`, con F in °F
  - `PRIMING_FACTORS = { saccarosio: 3.94, destrosio: 4.3, miele: 4.8, dme: 5.6 }` (g/L per 1 volume)
  - `primingGrams(volumeL: number, targetVol: number, tempC: number, sugar: keyof typeof PRIMING_FACTORS): number`: mai negativo
  - `hydrometerCorrection(sg: number, tempC: number, calibC = 20): number`: formula standard in °F `sg × (1.00130346 − 0.000134722124·T + 0.00000204052596·T² − 0.00000000232820948·T³) / (stessa espressione con la temperatura di taratura)`
  - `efficiency(og: number, volumeL: number, fermentables: {kg: number; pkl: number}[]): number | null`: `(og−1)×1000×L / Σ(kg×pkl) ×100`
  - `calories33cl(og: number, fg: number): number`: dalla formula di Evaluation.tsx di BrewPastore (ABW e estratto reale `0.1808·°P(og)+0.8192·°P(fg)`), copiata così com'è
  - `barToPsi(bar: number): number` (×14.5038)

- [ ] **Step 1:** `npm init -y`, `npm i -D typescript@5.6 vitest tsx @types/node`, script `"test": "vitest run"`, `type: module`.
- [ ] **Step 2: Test che falliscono**, in `tests/formulas.test.ts`:
  - `parseIt("1,050") === 1.05`, `parseIt("20,5") === 20.5`, `parseIt("") === null`, `parseIt("abc") === null`
  - `abv(1.050, 1.010)` ≈ `5.25` (±0.01); `abv(1.010, 1.050) === null`; `apparentAttenuation(1.050,1.010)` ≈ `80`
  - `residualCo2(20)` ≈ `0.86` (±0.02); `primingGrams(20, 2.5, 20, "saccarosio")` ≈ `129` (±2); `primingGrams(20, 0.5, 20, "saccarosio") === 0`
  - `hydrometerCorrection(1.050, 20) === 1.050` (±0.0001); `hydrometerCorrection(1.050, 40)` ≈ `1.0562` (±0.0003)
  - `efficiency(1.050, 20, [{kg: 4.5, pkl: 300}])` ≈ `74.1` (±0.2)
  - `plato(sgFromPlato(12))` ≈ `12`; `barToPsi(1)` ≈ `14.5038`
- [ ] **Step 3:** `npm test` → FAIL (modulo mancante).
- [ ] **Step 4:** Implementare `shared/formulas.ts` con le firme sopra.
- [ ] **Step 5:** `npm test` → PASS.
- [ ] **Step 6:** Commit `feat: progetto base e formule di birrificazione`.

### Task 2: Estrazione dei dati da BrewPastore

**Files:**
- Create: `shared/types.ts`, `shared/data.ts`, `scripts/extract-brewpastore.ts`, `data/styles.json`, `data/pairings.json`, `data/quotes.json`
- Test: `tests/data.test.ts`

**Interfaces:**
- Produces (`shared/types.ts`):
  - `StyleEntry { id: string; name: string; ferm: string; origin: string; og?: [number,number]; fg?: [number,number]; abv?: [number,number]; ibu?: [number,number]; ebc?: [number,number]; co2?: [number,number]; look: string; aroma: string; taste: string; story?: string }`
  - `Pairing { family: string; intro: string; dishes: Record<"antipasto"|"primo"|"secondo"|"dolce", {name: string; why: string}[]> }`
  - `Quote { id: string; category: "curiosita"|"consiglio"|"storia"|"proverbio"; text: string }`
  - `shared/data.ts` esporta `styles: StyleEntry[]`, `pairings: Pairing[]`, `quotes: Quote[]`, `recipes: Recipe[]` (Recipe in Task 3)
- Consumes: checkout di BrewPastore in `/home/user/buonpastore/brewpastore` (sola lettura).

- [ ] **Step 1: Test che falliscono** in `tests/data.test.ts`:
  - `styles.length === 47`, `id` unici, nessun alias (nessun `name` in minuscolo tipo `"american ipa"`)
  - per ogni intervallo presente `[a,b]`: `a <= b`; `og` e `fg` tra 0.990 e 1.150
  - `quotes.length >= 40`, nessuna `category` fuori dalle quattro ammesse, testi unici, ogni testo ≤ 220 caratteri
  - `pairings.length >= 1`, ogni famiglia ha tutte e 4 le portate
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Scrivere `scripts/extract-brewpastore.ts <percorso-brewpastore>`: importa con `tsx` `src/styleGuide.ts` (`STYLE_GUIDE`, `STYLE_CO2`), `src/styleStories.ts` (`STYLE_STORY`), `src/pairings.ts`, legge `supabase/seed/quotes_{curiosita,consiglio,storia,proverbio}.txt` (una frase per riga, righe vuote scartate, frasi > 220 caratteri scartate) e scrive i JSON con `id` slug del nome. Le emoji di pairings vengono tolte (il libro è in bianco e nero).
- [ ] **Step 4:** `npx tsx scripts/extract-brewpastore.ts /home/user/buonpastore/brewpastore`, poi `npm test` → PASS.
- [ ] **Step 5:** Commit `feat: dati di stili, abbinamenti e frasi`.

### Task 3: Calcolo delle ricette

**Files:**
- Create: `shared/recipeCalc.ts`; Modify: `shared/types.ts`
- Test: `tests/recipeCalc.test.ts`

**Interfaces:**
- Produces:
  - `Recipe { id: string; name: string; styleId: string; batchL: number; efficiency: number; boilMin: number; grains: {name: string; kg: number; pkl: number; ebc: number}[]; hops: {name: string; g: number; alpha: number; min: number; use: "bollitura"|"whirlpool"|"dry hop"}[]; yeast: {name: string; attenuation: number}; mash: {tempC: number; min: number}[]; fermTempC: number; co2Vol: number; description: string; notes: string }`
  - `RecipeStats { og: number; fg: number; abv: number; ibu: number; ebc: number }`
  - `calcRecipe(r: Recipe): RecipeStats`:
    - OG = `1 + Σ(kg×pkl)×eff/100 / batchL / 1000`
    - FG = `1 + (OG−1)×(1 − attenuation/100)`
    - IBU con **Tinseth**: solo `use: "bollitura"` (whirlpool e dry hop = 0), gravità di bollitura = OG
    - EBC con **Morey**: per ogni malto °L = `(ebc/1.97 + 0.76)/1.3546`; `MCU = Σ(kg×2.20462 × °L) / (batchL×0.264172)`; `SRM = 1.4922×MCU^0.6859`; `EBC = SRM×1.97`

- [ ] **Step 1: Test che falliscono:**
  - ricetta di prova: 20 L, eff 75, 4,5 kg pils (pkl 300, ebc 3,5), luppolo 30 g alfa 10% a 60 min, attenuazione 78 → `og` ≈ `1.0506` (±0.0005), `fg` ≈ `1.0111` (±0.0005), `ibu` tra 30 e 36, `ebc` tra 5 e 8
  - un luppolo `dry hop` non cambia l'`ibu`
  - `abv` coincide con `abv(og, fg)` di `shared/formulas.ts`
- [ ] **Step 2:** `npm test` → FAIL. **Step 3:** implementare. **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit `feat: calcolo OG, FG, IBU, EBC delle ricette`.

### Task 4: Ricerca e dieci ricette Luppol

**Files:**
- Create: `docs/research/ricette-fonti.md`, `data/recipes.json`
- Test: `tests/recipes.test.ts`

**Interfaces:**
- Consumes: `Recipe`, `calcRecipe` (Task 3), `styles` (Task 2), `famousBeers.ts` di BrewPastore (solo come elenco di nomi vietati nel test)

- [ ] **Step 1: Ricerca.** Cercare sul web le ricette homebrew più apprezzate e ripetute: le più votate e preparate sulle piattaforme di ricette pubbliche, le ricette vincitrici di concorsi homebrew pubblicate, i "classici" più citati dalle community. Scegliere **10 stili diversi** presenti in `styles.json`. In `ricette-fonti.md`, per ciascuna: stile, URL della fonte, perché è considerata apprezzata, ricetta di base in sintesi.
- [ ] **Step 2: Test che falliscono** in `tests/recipes.test.ts`:
  - `recipes.length === 10`, `styleId` tutti diversi ed esistenti in `styles`
  - per ogni ricetta, con `calcRecipe`: `og`, `fg`, `abv`, `ibu`, `ebc` dentro gli intervalli dello stile (tolleranza: ±0.002 su og e fg, ±0.3 su abv, ±10% su ibu ed ebc)
  - nessun `name` contiene (case-insensitive) un nome di birra o birrificio di `FAMOUS_BEERS` né la parola "clone"
  - `description` tra 300 e 700 caratteri (deve stare in una pagina insieme alla ricetta)
- [ ] **Step 3: Riformulare** ogni ricetta: cambiare almeno 2 elementi (un malto, un luppolo, le proporzioni o il profilo di mash), nome Luppol originale, descrizione e note scritte da zero.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit `feat: dieci ricette Luppol`. **Nota per Stefano nel report del task:** elenco delle 10 ricette da rivedere.

### Task 5: Pagine del libro

**Files:**
- Create: `book/layout.ts`, `book/sections/apertura.ts`, `prontuario.ts`, `stili.ts`, `tavola.ts`, `schede.ts`, `ricette.ts`, `chiusura.ts`, `book/sections/index.ts`
- Test: `tests/book-sections.test.ts`

**Interfaces:**
- Consumes: `shared/data.ts`, `shared/formulas.ts`, `calcRecipe`
- Produces:
  - `book/layout.ts`: `page(content: string, opts?: {footer?: string; blankAllowed?: boolean}): string` → una `<div class="page">`; `printCss(): string` (dimensioni 7in×10in, margini dei Global Constraints, font @fontsource incorporati via `file://`); `QR_URL = "https://luppol.it/diario"`
  - ogni sezione: `export function <nome>(): string[]` (un elemento per pagina)
  - `book/sections/index.ts`: `allPages(): string[]`, che aggiunge pagine "Note" in fondo finché il totale è pari

Contenuti (dallo spec, sezioni 1–7):
- `apertura`: frontespizio, colophon (Luppol, anno, "Contenuti realizzati con l'aiuto dell'intelligenza artificiale e rivisti dall'autore"), come usare il diario, pagina QR (immagine QR generata con `qrcode` da `QR_URL`), indice → 6 pagine
- `prontuario`: formule, tabella priming (righe: volumi 1,8–3,2 a passi di 0,2; colonne: 4 zuccheri; 20 L a 20 °C, calcolata con `primingGrams`), tabella correzione densità (10–40 °C), conversioni bar/PSI e °P/SG, pH del mash → 10 pagine
- `stili`: 2 stili per pagina → 24 pagine
- `tavola`: abbinamenti → 8 pagine
- `schede`: 40 × 2 pagine con i campi dello spec; frase `quotes[i]` nel piè di pagina della pagina destra → 80 pagine
- `ricette`: 1 pagina per ricetta con statistiche da `calcRecipe` → 10 pagine, più 1 pagina introduttiva
- `chiusura`: indice cotte (2 pp.), "I miei consigli" (2 pp., segnaposto `<!-- TESTO DI STEFANO -->` con testo provvisorio marcato "BOZZA"), note → 6 pagine

- [ ] **Step 1: Test che falliscono:** conteggio pagine per sezione come sopra; `allPages().length` pari e tra 145 e 156; la pagina QR contiene un `<img` o `<svg`; ogni pagina di `schede` destra contiene il testo di una frase.
- [ ] **Step 2:** `npm test` → FAIL. **Step 3:** implementare. **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit `feat: pagine del libro`.

### Task 6: PDF dell'interno e controlli KDP

**Files:**
- Create: `book/kdp.ts`, `book/build.ts`
- Test: `tests/kdp.test.ts`, `tests/book-pdf.test.ts`

**Interfaces:**
- Produces:
  - `book/kdp.ts`: `TRIM = {w: 7, h: 10}`, `BLEED = 0.125`, `spineWidthIn(pages: number): number` (`pages × 0.002252`), `coverSizeIn(pages: number): {w: number; h: number}` (`w = 2×7 + spine + 2×0.125`, `h = 10 + 2×0.125`), `spineTextAllowed(pages: number): boolean` (`pages > 79`)
  - `book/build.ts`: `buildInterior(outDir = "out"): Promise<{pdf: string; pages: number}>`. Scrive `out/interno.html`, apre con Playwright, **fallisce se un `.page` sborda** (`scrollHeight > clientHeight + 1`, messaggio con indice pagina), stampa `page.pdf({ width: "7in", height: "10in", printBackground: true, preferCSSPageSize: true })`.
  - script `"book": "tsx book/build.ts && tsx book/cover.ts"`

- [ ] **Step 1: Test che falliscono:**
  - `spineWidthIn(150)` ≈ `0.3378`; `coverSizeIn(150)` ≈ `{w: 14.5878, h: 10.25}`; `spineTextAllowed(79) === false`, `(80) === true`
  - `book-pdf.test.ts` (timeout 120 s): dopo `buildInterior()`, con pdf-lib, numero pagine = `allPages().length`, ogni pagina 504×720 pt (±1), il file contiene `/FontFile2` o `/FontFile3` (font incorporati)
  - un test di sbordamento: `buildInterior` con una pagina di prova piena di testo lancia un errore che contiene `"sborda"`
- [ ] **Step 2:** FAIL. **Step 3:** implementare. **Step 4:** PASS.
- [ ] **Step 5: Controllo a vista:** salvare con Playwright gli screenshot (deviceScaleFactor 2) delle pagine 1, 7, 18, 45, 46, 130 in `out/anteprime/` e guardarli: accenti (Kölsch, Märzen), "CO₂", tabelle allineate, campi da scrivere a mano leggibili.
- [ ] **Step 6:** Commit `feat: PDF dell'interno con controlli KDP`.

### Task 7: Copertina

**Files:**
- Create: `book/cover.ts`
- Test: `tests/cover.test.ts`

**Interfaces:**
- Consumes: `coverSizeIn`, `spineTextAllowed`, `BLEED` (Task 6), `QR_URL` (Task 5), numero pagine da `allPages().length`
- Produces: `buildCover(pages: number, outDir = "out"): Promise<string>` → `out/copertina.pdf`, una sola pagina

Layout (da sinistra): retro (testo di presentazione, QR piccolo, spazio vuoto 2″×1,2″ in basso a destra per il codice a barre KDP), dorso ("DIARIO DI COTTA · Luppol" in verticale, se ammesso), fronte (titolo, sottotitolo, Luppol, illustrazione vettoriale semplice di luppolo in SVG fatta a mano, niente immagini AI). Testo a ≥ 0,125″ dentro la linea di taglio, e ≥ 0,0625″ dai bordi del dorso.

- [ ] **Step 1: Test che falliscono:** dimensione della pagina PDF = `coverSizeIn(pages)` × 72 pt (±1); con `pages = 60` il testo del dorso non compare nell'HTML.
- [ ] **Step 2:** FAIL. **Step 3:** implementare. **Step 4:** PASS + screenshot in `out/anteprime/copertina.png` da guardare.
- [ ] **Step 5:** Commit `feat: copertina`.

### Task 8: App luppol.it

**Files:**
- Create: `app/index.html`, `app/vite.config.ts` (root `app`, `outDir: ../dist`), `app/src/main.tsx`, `app/src/App.tsx`, `app/src/pages/{Diario,Calcolatori,Stili,Tavola,Libro}.tsx`, `app/src/components/NumberField.tsx`, `app/src/styles.css`, `app/public/404.html`
- Test: `tests/app-build.test.ts`, `tests/app-e2e.test.ts`

**Interfaces:**
- Consumes: `shared/formulas.ts` (inclusi `parseIt`, `fmtIt`), `shared/data.ts`
- Produces: rotte `/` e `/diario` (stessa pagina di benvenuto per i lettori del libro, con i link alle sezioni), `/calcolatori`, `/stili`, `/stili/:id`, `/tavola`, `/libro`. Il link ad Amazon in `/libro` è una costante `AMAZON_URL` con valore `""`: se vuota mostra "Presto su Amazon".
- `NumberField`: `type="text" inputMode="decimal"`, legge il valore con `parseIt`.

Calcolatori: priming (con volumi suggeriti dallo stile, `co2`), grado alcolico + attenuazione, correzione della densità per temperatura, efficienza (1 malto o più righe), conversioni bar/PSI e °P/SG.

- [ ] **Step 1:** `npm i react@18.3.1 react-dom@18.3.1 react-router-dom@6.28.0` e `npm i -D vite@5.4.21 @vitejs/plugin-react@4.7.0 @types/react @types/react-dom`; script `"app:dev"`, `"app:build": "vite build --config app/vite.config.ts && node scripts/postbuild.mjs"`. `scripts/postbuild.mjs` copia `dist/index.html` in `dist/diario/index.html`, `dist/calcolatori/index.html`, `dist/stili/index.html`, `dist/tavola/index.html`, `dist/libro/index.html` e `dist/404.html`.
- [ ] **Step 2: Test che falliscono:**
  - `app-build.test.ts`: dopo `npm run app:build` esistono `dist/index.html` e `dist/diario/index.html`
  - `app-e2e.test.ts` (Playwright su `vite preview`): `/diario` mostra "Diario di cotta"; in `/calcolatori`, scrivendo `20` litri, `2,5` volumi, `20` °C, saccarosio → compare `129` (±2) g; `/stili` elenca 47 stili; `/stili/kolsch` mostra "Kölsch"
- [ ] **Step 3:** FAIL. **Step 4:** implementare (adatto al telefono, stessa palette sobria del libro). **Step 5:** PASS.
- [ ] **Step 6:** Commit `feat: app luppol.it`.

### Task 9: Pubblicazione e istruzioni

**Files:**
- Create: `app/public/CNAME` (`luppol.it`), `.github/workflows/pages.yml`, `README.md`
- Test: `tests/app-build.test.ts` (aggiungere)

- [ ] **Step 1: Test che fallisce:** dopo il build `dist/CNAME` contiene esattamente `luppol.it`.
- [ ] **Step 2:** FAIL. **Step 3:** aggiungere `CNAME`; workflow GitHub Actions: Node 22, `npm ci`, `npm test -- --exclude tests/book-pdf.test.ts --exclude tests/app-e2e.test.ts`, `npm run app:build`, deploy con `actions/upload-pages-artifact@v3` + `actions/deploy-pages@v4`. **Step 4:** PASS.
- [ ] **Step 5:** `README.md` in italiano con: comandi (`npm test`, `npm run book`, `npm run app:dev`); **cose che fa Stefano**: creare il repo GitHub `luppol` e fare il push; registrare luppol.it; impostare i DNS di GitHub Pages (record A 185.199.108.153, .109, .110, .111 e `www` CNAME `<account>.github.io`); attivare HTTPS in Settings → Pages; controllare il marchio su UIBM/EUIPO; rivedere le 10 ricette e i valori del prontuario; scrivere "I miei consigli"; su KDP caricare `out/interno.pdf` e `out/copertina.pdf`, spuntare la dichiarazione di contenuti AI, carta bianca, B/N, 7×10, prezzo indicativo 12,99 € da verificare col calcolatore KDP; parole chiave proposte (7, tra cui "all grain", "homebrewing", "birra fatta in casa").
- [ ] **Step 6:** `npm test && npm run book && npm run app:build` → tutto verde, poi commit `docs: pubblicazione e istruzioni`.
