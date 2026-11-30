import { apertura } from "./apertura";
import { prontuario } from "./prontuario";
import { stili } from "./stili";
import { tavola } from "./tavola";
import { schede } from "./schede";
import { degustazioni } from "./degustazioni";
import { ricette } from "./ricette";
import { chiusura } from "./chiusura";
import { lines, page } from "../layout";
import { hopSvg } from "../../shared/hop";

export interface Section { key: string; title: string; text: string; pages: () => string[] }

/** Le sezioni del libro, ognuna aperta da una pagina che ne spiega il contenuto. */
export const SECTIONS: Section[] = [
  { key: "prontuario", title: "Il prontuario", pages: prontuario,
    text: "Formule, tabelle e valori di riferimento da tenere a portata di mano durante la cotta: priming, correzione della densità, conversioni, acqua e pH, temperature del mash, lieviti, malti, i difetti più comuni e un glossario." },
  { key: "stili", title: "Guida agli stili", pages: stili,
    text: "47 stili in ordine alfabetico, con gli intervalli di densità, grado alcolico, amaro, colore e carbonazione, e una descrizione di aspetto, aroma e gusto. Sotto ogni stile c'è spazio per le tue note e gli assaggi." },
  { key: "tavola", title: "Birra a tavola", pages: tavola,
    text: "Le regole per abbinare birra e cibo e, per ogni famiglia di stili, antipasti, primi, secondi e dolci con il motivo dell'abbinamento." },
  { key: "schede", title: "Le schede di cotta", pages: schede,
    text: "40 cotte, ognuna su due pagine affiancate: a sinistra la ricetta e la giornata di cotta, a destra la fermentazione, l'imbottigliamento e l'assaggio." },
  { key: "degustazioni", title: "Le schede di degustazione", pages: degustazioni,
    text: "40 schede, due per pagina, per le tue birre e per quelle che assaggi in giro: voto, aspetto, schiuma, aroma, gusto, amaro, corpo, bollicine, finale e abbinamenti." },
  { key: "ricette", title: "Dieci ricette Luppol", pages: ricette,
    text: "Dieci ricette su 20 litri, riformulate partendo da alcune delle ricette casalinghe più preparate e apprezzate: pronte da brassare o da usare come base per le tue." },
  { key: "chiusura", title: "In fondo al diario", pages: chiusura,
    text: "L'indice delle tue cotte, per ritrovarle a colpo d'occhio, i consigli di chi fa birra da anni e le pagine per le note." },
];

function divider(s: Section, n: number) {
  return page(`<div data-section="${s.key}"></div>${hopSvg(0.9, "#111", "#fff")}
    <div class="kicker" style="margin-top:0.3in">Parte ${n}</div>
    <h1 style="font-size:30pt;margin:0.1in 0 0.2in">${s.title}</h1>
    <p style="max-width:4.2in;font-size:11pt;line-height:1.5">${s.text}</p>`, { cls: "divider title-page", noFolio: true });
}

const notePage = () => page(`<h2>Note</h2>${lines(30)}`);

/** Tutte le pagine del libro, numerate, con l'indice compilato e il totale reso pari. */
export async function allPages(): Promise<string[]> {
  const pages = [...(await apertura())];
  SECTIONS.forEach((s, i) => {
    if (pages.length % 2) pages.push(notePage()); // l'apertura di sezione va sempre su una pagina destra
    pages.push(divider(s, i + 1), ...s.pages());
  });
  while (pages.length % 2) pages.push(notePage());
  const numbered = pages.map((p, i) => p.replace("{{FOLIO}}", String(i + 1)));
  return numbered.map((p) =>
    p.replace(/\{\{TOC:([a-z-]+)\}\}/g, (_, key: string) => {
      let at = numbered.findIndex((x) => x.includes(`data-section="${key}"`));
      if (at < 0) at = numbered.findIndex((x) => x.includes(`id="${key}"`));
      if (at < 0) throw new Error(`Voce di indice senza pagina: ${key}`);
      return String(at + 1);
    }),
  );
}
