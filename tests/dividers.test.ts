import { describe, expect, it } from "vitest";
import { allPages, SECTIONS } from "../book/sections";

describe("pagine di apertura delle sezioni", () => {
  it("ogni sezione dell'indice ha la sua pagina di apertura, sempre su pagina destra (dispari)", async () => {
    const pages = await allPages();
    expect(SECTIONS.map((s) => s.key)).toEqual(["prontuario", "stili", "schede", "ricette", "chiusura"]);
    for (const s of SECTIONS) {
      const at = pages.findIndex((p) => p.includes(`data-section="${s.key}"`));
      expect(at, s.key).toBeGreaterThan(0);
      expect((at + 1) % 2, `${s.key} a pagina ${at + 1}`).toBe(1);
      expect(pages[at]).toContain(s.title);
    }
  });

  it("l'indice rimanda alle pagine di apertura", async () => {
    const pages = await allPages();
    const toc = pages.find((p) => p.includes("<h2>Indice</h2>"))!;
    const divider = pages.findIndex((p) => p.includes('data-section="prontuario"'));
    expect(toc).toContain(`Il prontuario</td><td class="n">${divider + 1}<`);
  });

  it("le pagine di apertura usano il luppolo ad acquerello e i titoli a mano", async () => {
    const pages = await allPages();
    const d = pages.find((p) => p.includes('data-section="prontuario"'))!;
    expect(d).toMatch(/<img[^>]+luppolo-bn\.png/);
    expect(d).toContain('class="hand"');
  });
});
