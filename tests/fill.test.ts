import { describe, expect, it } from "vitest";
import { measureFill } from "../book/build";
import { allPages } from "../book/sections";
import { page } from "../book/layout";

describe("riempimento delle pagine", () => {
  it("misura quanto è piena una pagina", async () => {
    const [vuota, piena] = await measureFill([page("<p>riga</p>"), page(`<div style="height:8.5in"></div>`)]);
    expect(vuota).toBeLessThan(0.1);
    expect(piena).toBeGreaterThan(0.9);
  }, 60_000);

  it("le pagine di testo da riempire sono piene almeno all'80%", async () => {
    const pages = await allPages();
    const fill = await measureFill(pages);
    const poor = pages
      .map((p, i) => ({ n: i + 1, f: fill[i], must: p.includes("must-fill") }))
      .filter((x) => x.must && x.f < 0.8)
      .map((x) => `pagina ${x.n}: ${Math.round(x.f * 100)}%`);
    expect(poor).toEqual([]);
  }, 120_000);
});
