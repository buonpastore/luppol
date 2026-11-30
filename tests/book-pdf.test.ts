import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PDFDocument } from "pdf-lib";
import { buildInterior, renderPdf } from "../book/build";
import { allPages } from "../book/sections";
import { page } from "../book/layout";

describe("PDF dell'interno", () => {
  it("ha tutte le pagine a 7×10 pollici e i font incorporati", async () => {
    const { pdf, pages } = await buildInterior("out");
    expect(pages).toBe((await allPages()).length);
    const bytes = readFileSync(pdf);
    const doc = await PDFDocument.load(bytes);
    expect(doc.getPageCount()).toBe(pages);
    for (const p of doc.getPages()) {
      expect(Math.abs(p.getWidth() - 504)).toBeLessThanOrEqual(1);
      expect(Math.abs(p.getHeight() - 720)).toBeLessThanOrEqual(1);
    }
    expect(/FontFile2|FontFile3/.test(bytes.toString("latin1"))).toBe(true);
  }, 120_000);

  it("si ferma se un testo sborda dalla pagina", async () => {
    const tooLong = page(`<p>${"Testo lunghissimo che non entra nella pagina. ".repeat(900)}</p>`);
    await expect(renderPdf([page("<p>ok</p>"), tooLong], "out/prova-sborda.pdf")).rejects.toThrow(/sborda/);
  }, 60_000);
});
