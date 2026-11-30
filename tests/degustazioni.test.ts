import { describe, expect, it } from "vitest";
import { degustazioni } from "../book/sections/degustazioni";
import { schede } from "../book/sections/schede";
import { TASTING_SCALES, AROMAS } from "../shared/tasting";

// Le schede restano nel codice per il futuro Quaderno di degustazione.
describe("schede di degustazione", () => {
  it("sono 40, due per pagina", () => {
    const pages = degustazioni();
    expect(pages.length).toBe(20);
    expect(pages.join("").match(/Degustazione n° \d+/g)?.length).toBe(40);
  });
  it("usano i parametri della sezione Degustazioni di BrewPastore", () => {
    const html = degustazioni()[0];
    for (const s of TASTING_SCALES) for (const w of [s.label, ...s.anchors]) expect(html).toContain(w);
    for (const a of AROMAS) expect(html).toContain(a);
    for (const w of ["Birrificio / Cotta n°", "Abbinamenti", "Note generali", "Voto"]) expect(html).toContain(w);
  });
  it("le stesse scale sono nel riquadro Assaggio delle schede di cotta", () => {
    const right = schede()[1];
    for (const s of TASTING_SCALES) for (const w of s.anchors) expect(right).toContain(w);
  });
});
