import { describe, expect, it } from "vitest";
import { recipes, styles } from "../shared/data";
import { calcRecipe } from "../shared/recipeCalc";
import famous from "../data/famous-names.json";

const within = (v: number, r: [number, number] | undefined, abs: number, rel = 0) => {
  if (!r) return true;
  const tol = abs + rel * r[1];
  return v >= r[0] - tol && v <= r[1] + tol;
};

describe("ricette Luppol", () => {
  it("sono 10, di stili diversi ed esistenti", () => {
    expect(recipes.length).toBe(10);
    const ids = recipes.map((r) => r.styleId);
    expect(new Set(ids).size).toBe(10);
    for (const id of ids) expect(styles.some((s) => s.id === id), id).toBe(true);
  });
  for (const r of recipes) {
    it(`${r.name} rientra nello stile`, () => {
      const st = styles.find((s) => s.id === r.styleId)!;
      const c = calcRecipe(r);
      expect(within(c.og, st.og, 0.002), `og ${c.og}`).toBe(true);
      expect(within(c.fg, st.fg, 0.002), `fg ${c.fg}`).toBe(true);
      expect(within(c.abv, st.abv, 0.3), `abv ${c.abv}`).toBe(true);
      expect(within(c.ibu, st.ibu, 0, 0.1), `ibu ${c.ibu}`).toBe(true);
      expect(within(c.ebc, st.ebc, 0, 0.1), `ebc ${c.ebc}`).toBe(true);
    });
    it(`${r.name} non usa nomi commerciali e ha una descrizione della giusta lunghezza`, () => {
      const n = r.name.toLowerCase();
      expect(n).not.toContain("clone");
      for (const f of famous as string[]) expect(n.includes(f.toLowerCase()), f).toBe(false);
      expect(r.description.length).toBeGreaterThanOrEqual(300);
      expect(r.description.length).toBeLessThanOrEqual(700);
    });
  }
});
