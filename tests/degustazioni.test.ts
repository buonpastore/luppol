import { describe, expect, it } from "vitest";
import { degustazioni } from "../book/sections/degustazioni";
import { schede } from "../book/sections/schede";
import { apertura } from "../book/sections/apertura";
import { allPages } from "../book/sections";
import { coverHtml } from "../book/cover";
import { TASTING_SCALES, AROMAS } from "../shared/tasting";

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
  it("stanno dopo le schede di cotta, e il libro ha 166 pagine", async () => {
    const pages = await allPages();
    expect(pages.length).toBe(166);
    const cotte = pages.findIndex((p) => p.includes('id="schede"'));
    const deg = pages.findIndex((p) => p.includes('id="degustazioni"'));
    expect(deg).toBe(cotte + 80);
  });
  it("sono citate in apertura, nell'indice e in copertina", async () => {
    const ap = (await apertura()).join("");
    expect(ap).toContain("schede di degustazione");
    expect(ap).toContain("{{TOC:degustazioni}}");
    const cover = await coverHtml(166);
    expect(cover).toContain("40 schede di degustazione");
    expect(cover).toContain("40 DEGUSTAZIONI");
  });
});
