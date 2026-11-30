/**
 * Estrazione una tantum dei dati da un checkout di BrewPastore (sola lettura).
 * Uso: npx tsx scripts/extract-brewpastore.ts <percorso-brewpastore>
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import type { Pairing, Quote, QuoteCategory, StyleEntry } from "../shared/types";

const root = resolve(process.argv[2] ?? "");
if (!process.argv[2]) throw new Error("Indica il percorso del checkout di BrewPastore");
const load = (f: string) => import(pathToFileURL(join(root, "src", f)).href);

const slug = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const { STYLE_GUIDE, STYLE_CO2 } = await load("styleGuide.ts");
const { STYLE_STORY } = await load("styleStories.ts");
const { pairingFor } = await load("pairings.ts");
const { FAMOUS_BEERS } = await load("famousBeers.ts");

const families = new Map<string, Pairing>();
const styles: StyleEntry[] = Object.entries(STYLE_GUIDE as Record<string, any>).map(([name, s]) => {
  const p = pairingFor(name);
  if (!families.has(p.family)) {
    const dishes = Object.fromEntries(
      Object.entries(p.dishes as Record<string, { name: string; why: string }[]>).map(([c, list]) => [
        c, list.map(({ name: n, why }) => ({ name: n, why })),
      ]),
    ) as Pairing["dishes"];
    families.set(p.family, { family: p.family, intro: p.intro, dishes });
  }
  const e: StyleEntry = {
    id: slug(name), name, ferm: s.ferm, origin: s.origin,
    og: s.og, fg: s.fg, abv: s.abv, ibu: s.ibu, ebc: s.ebc, co2: STYLE_CO2[name],
    look: s.look, aroma: s.aroma, taste: s.taste, story: STYLE_STORY[name], pairingFamily: p.family,
  };
  return JSON.parse(JSON.stringify(e)); // toglie i campi undefined
});

const CATS: QuoteCategory[] = ["curiosita", "consiglio", "storia", "proverbio"];
const seen = new Set<string>();
const quotes: Quote[] = [];
for (const category of CATS) {
  const lines = readFileSync(join(root, "supabase/seed", `quotes_${category}.txt`), "utf8").split("\n");
  lines.forEach((raw, i) => {
    const text = raw.trim();
    if (!text || text.length > 220 || seen.has(text)) return;
    seen.add(text);
    quotes.push({ id: `${category}-${i + 1}`, category, text });
  });
}

// Solo per i test: nomi di birre e birrifici commerciali da non usare nelle ricette Luppol.
const famous = new Set<string>();
for (const list of Object.values(FAMOUS_BEERS as Record<string, { name: string; brewery: string }[]>))
  for (const b of list) {
    famous.add(b.brewery.replace(/\s*\(.*\)/, "").trim());
    if (b.name.split(" ").length > 1 || b.name.length > 6) famous.add(b.name);
  }

const out = (f: string, v: unknown) => writeFileSync(join("data", f), JSON.stringify(v, null, 2) + "\n");
out("styles.json", styles);
out("pairings.json", [...families.values()]);
out("quotes.json", quotes);
out("famous-names.json", [...famous].sort());
console.log(`stili ${styles.length}, famiglie ${families.size}, frasi ${quotes.length}, nomi vietati ${famous.size}`);
