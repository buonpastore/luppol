import { describe, expect, it } from "vitest";
import { calcRecipe } from "../shared/recipeCalc";
import { abv } from "../shared/formulas";
import type { Recipe } from "../shared/types";

const base: Recipe = {
  id: "prova", name: "Prova", styleId: "pilsner", batchL: 20, efficiency: 75, boilMin: 60,
  grains: [{ name: "Pils", kg: 4.5, pkl: 300, ebc: 3.5 }],
  hops: [{ name: "Luppolo", g: 30, alpha: 10, min: 60, use: "bollitura" }],
  yeast: { name: "Lievito", attenuation: 78 },
  mash: [{ tempC: 66, min: 60 }], fermTempC: 12, co2Vol: 2.5, description: "", notes: "",
};

describe("calcRecipe", () => {
  it("calcola densità iniziale e finale", () => {
    const s = calcRecipe(base);
    expect(Math.abs(s.og - 1.0506)).toBeLessThan(0.0005);
    expect(Math.abs(s.fg - 1.0111)).toBeLessThan(0.0005);
  });
  it("calcola l'amaro con Tinseth", () => {
    const { ibu } = calcRecipe(base);
    expect(ibu).toBeGreaterThan(30);
    expect(ibu).toBeLessThan(36);
  });
  it("calcola il colore con Morey", () => {
    const { ebc } = calcRecipe(base);
    expect(ebc).toBeGreaterThan(5);
    expect(ebc).toBeLessThan(8);
  });
  it("non conta il dry hop nell'amaro", () => {
    const withDry = { ...base, hops: [...base.hops, { name: "Dry", g: 100, alpha: 12, min: 0, use: "dry hop" as const }] };
    expect(calcRecipe(withDry).ibu).toBeCloseTo(calcRecipe(base).ibu, 6);
  });
  it("usa la stessa formula del grado alcolico", () => {
    const s = calcRecipe(base);
    expect(s.abv).toBeCloseTo(abv(s.og, s.fg)!, 6);
  });
});
