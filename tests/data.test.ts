import { describe, expect, it } from "vitest";
import { pairings, quotes, styles } from "../shared/data";

const RANGES = ["og", "fg", "abv", "ibu", "ebc", "co2"] as const;

describe("stili", () => {
  it("sono 47, con id unici e senza alias", () => {
    expect(styles.length).toBe(47);
    expect(new Set(styles.map((s) => s.id)).size).toBe(47);
    for (const s of styles) expect(s.name[0]).toBe(s.name[0].toUpperCase());
  });
  it("hanno intervalli ordinati e densità plausibili", () => {
    for (const s of styles) {
      for (const k of RANGES) {
        const r = s[k];
        if (!r) continue;
        expect(r[0], `${s.name} ${k}`).toBeLessThanOrEqual(r[1]);
      }
      for (const k of ["og", "fg"] as const) {
        const r = s[k];
        if (!r) continue;
        expect(r[0]).toBeGreaterThanOrEqual(0.99);
        expect(r[1]).toBeLessThanOrEqual(1.15);
      }
    }
  });
  it("hanno una famiglia di abbinamenti esistente", () => {
    const fams = new Set(pairings.map((p) => p.family));
    for (const s of styles) expect(fams.has(s.pairingFamily!), s.name).toBe(true);
  });
});

describe("frasi", () => {
  it("sono almeno 40, solo nelle categorie ammesse, uniche e brevi", () => {
    expect(quotes.length).toBeGreaterThanOrEqual(40);
    const ok = new Set(["curiosita", "consiglio", "storia", "proverbio"]);
    for (const q of quotes) {
      expect(ok.has(q.category)).toBe(true);
      expect(q.text.length).toBeLessThanOrEqual(220);
    }
    expect(new Set(quotes.map((q) => q.text)).size).toBe(quotes.length);
  });
});

describe("abbinamenti", () => {
  it("hanno tutte e quattro le portate", () => {
    expect(pairings.length).toBeGreaterThanOrEqual(1);
    for (const p of pairings)
      for (const c of ["antipasto", "primo", "secondo", "dolce"] as const) expect(p.dishes[c].length).toBeGreaterThan(0);
  });
});
