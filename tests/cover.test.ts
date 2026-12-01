import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PDFDocument } from "pdf-lib";
import { buildCover, coverHtml } from "../book/cover";
import { coverSizeIn } from "../book/kdp";

describe("copertina", () => {
  it("ha le misure KDP calcolate dal numero di pagine", async () => {
    const pdf = await buildCover(146, "out");
    const doc = await PDFDocument.load(readFileSync(pdf));
    expect(doc.getPageCount()).toBe(1);
    const { w, h } = coverSizeIn(146);
    const p = doc.getPage(0);
    expect(Math.abs(p.getWidth() - w * 72)).toBeLessThanOrEqual(1);
    expect(Math.abs(p.getHeight() - h * 72)).toBeLessThanOrEqual(1);
  }, 60_000);

  it("non mette testo sul dorso con poche pagine", async () => {
    expect(await coverHtml(60)).not.toContain('class="spine-text"');
    expect(await coverHtml(146)).toContain('class="spine-text"');
  });

  it("contiene il QR verso l'app", async () => {
    const html = await coverHtml(146);
    expect(html).toContain("luppol.it/diario");
    expect(html).toMatch(/<svg/);
  });

  it("usa il luppolo stilizzato in copertina", async () => {
    const html = await coverHtml(108);
    expect(html).toMatch(/<img[^>]+copertina-diario[^>]+alt="Diario di cotta"/);
    expect(html).not.toContain("#1d3527"); // niente più verde scuro: carta crema come l'illustrazione
  });

  it("descrive il nuovo contenuto senza le degustazioni", async () => {
    const html = await coverHtml(108);
    expect(html).not.toMatch(/degustazion/i);
    expect(html).toContain("30 schede di cotta");
  });
});
