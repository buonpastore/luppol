import { apertura } from "./apertura";
import { prontuario } from "./prontuario";
import { stili } from "./stili";
import { tavola } from "./tavola";
import { schede } from "./schede";
import { ricette } from "./ricette";
import { degustazioni } from "./degustazioni";
import { chiusura } from "./chiusura";
import { lines, page } from "../layout";

/** Tutte le pagine del libro, numerate, con l'indice compilato e il totale reso pari. */
export async function allPages(): Promise<string[]> {
  const pages = [...(await apertura()), ...prontuario(), ...stili(), ...tavola(), ...schede(), ...degustazioni(), ...ricette(), ...chiusura()];
  while (pages.length % 2) pages.push(page(`<h2>Note</h2>${lines(30)}`));
  const numbered = pages.map((p, i) => p.replace("{{FOLIO}}", String(i + 1)));
  return numbered.map((p) =>
    p.replace(/\{\{TOC:([a-z-]+)\}\}/g, (_, key: string) => {
      const at = numbered.findIndex((x) => x.includes(`id="${key}"`));
      if (at < 0) throw new Error(`Voce di indice senza pagina: ${key}`);
      return String(at + 1);
    }),
  );
}
