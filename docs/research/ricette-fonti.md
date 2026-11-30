# Ricette di partenza: fonti e riformulazione

Ricerca del 30/11/2026. Fonti: due classifiche pubbliche delle ricette homebrew più viste e preparate.

- **HBT** = [HomeBrewTalk Top 100 Recipes, posizioni 24–1](https://homebrewtalk.com/threads/the-homebrewtalk-top-100-recipes-24-1.678839/).
  È la classifica delle ricette più viste e preparate del principale forum di homebrewing in lingua inglese: le prime cinque hanno superato insieme i 2 milioni di visualizzazioni.
- **AHA** = [American Homebrewers Association, Top 25 Homebrew Recipes 2024](https://homebrewersassociation.org/homebrew-recipes-collection/top-25-homebrew-recipes-in-2024/).
  Sono le ricette più viste nel 2024 sul portale dell'associazione americana degli homebrewer, in gran parte ricette originali vincitrici di concorsi.

**Criteri di scelta:**
- solo ricette **originali di homebrewer**: i "clone" di birre commerciali sono esclusi;
- 10 stili diversi presenti nella guida agli stili;
- stili adatti a un impianto casalingo, con una sola lager-ale (Kölsch) che chiede il freddo.

| # | Ricetta Luppol | Stile | Ricetta di partenza (fonte) | Cosa abbiamo cambiato |
|---|---|---|---|---|
| 1 | Biondina del Centenario | Golden Ale | Centennial Blonde (HBT #1) | Amarillo a fine bollitura; frumento per la schiuma |
| 2 | Pale di Casa | APA | Haus Pale Ale (HBT #2) e Nearly Nirvana Pale Ale (AHA #3) | Citra in whirlpool; meno caramello; dry hop Cascade |
| 3 | Tre Cereali | Cream Ale | Cream of Three Crops (HBT #3) | Base Pils; luppoli tedeschi (Perle, Hallertau) |
| 4 | Saison della Cascina | Saison | Cottage House Saison (HBT #11) | Malto Monaco e un filo di caramello; zucchero per asciugare |
| 5 | Bianca di Baviera | Weiss | Bavarian Hefeweizen (HBT #13) | Un po' di Monaco; mash a gradini con sosta a 45 °C |
| 6 | Porter del Porto | Porter | Robust Porter (HBT #21) | Niente malto nero; più cioccolato; avena |
| 7 | Rossa di Brigida | Irish Red Ale | Brighid's Irish Red Ale (AHA #2) e Raging Red (HBT #18) | Solo due caramelli; orzo tostato dosato per il colore |
| 8 | Nocciola Scura | Brown Ale | Nut Brown AG (HBT #17) | Più malto Biscuit; meno cioccolato |
| 9 | Ale sul Reno | Kölsch | Iceberg! Kölsch (AHA #15) | Malto Vienna; Tettnang |
| 10 | IPA del Cinquantenario | IPA | Maltose Falcons 50th Anniversary IPA (AHA #1) | Zucchero per asciugare; Simcoe in whirlpool e in dry hop |

## Come sono state fatte le ricette Luppol

- Delle ricette di partenza si è preso lo **schema generale** (stile, tipo di base, famiglie di luppoli), non le dosi esatte. Le liste di ingredienti non sono protette; i testi sì, e infatti descrizioni e note sono **scritte da zero**.
- Ogni ricetta cambia almeno due elementi rispetto alla base (vedi tabella).
- Valori calcolati con `shared/recipeCalc.ts` su 20 L ed efficienza 72%, controllati dal test `tests/recipes.test.ts` contro gli intervalli dello stile.
- I nomi non contengono nomi di birre o birrifici commerciali (controllo automatico).

## Da fare: Stefano

- [ ] Rivedere ogni ricetta: dosi, temperature, lieviti indicati.
- [ ] Brassarne almeno 2–3 prima dell'uscita del libro.
- [ ] Adattare l'efficienza se il vostro impianto rende diversamente: i valori del libro sono su 72%.
