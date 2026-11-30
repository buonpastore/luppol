import { abv } from "./formulas";
import type { Recipe, RecipeStats } from "./types";

/** OG, FG, ABV, IBU (Tinseth) ed EBC (Morey) di una ricetta. */
export function calcRecipe(r: Recipe): RecipeStats {
  const points = r.grains.reduce((s, g) => s + g.kg * g.pkl, 0);
  const og = 1 + (points * (r.efficiency / 100)) / r.batchL / 1000;
  const fg = 1 + (og - 1) * (1 - r.yeast.attenuation / 100);

  const bigness = 1.65 * Math.pow(0.000125, og - 1);
  const ibu = r.hops
    .filter((h) => h.use === "bollitura")
    .reduce((s, h) => {
      const util = bigness * ((1 - Math.exp(-0.04 * h.min)) / 4.15);
      return s + util * ((h.alpha / 100) * h.g * 1000) / r.batchL;
    }, 0);

  const gal = r.batchL * 0.264172;
  const mcu = r.grains.reduce((s, g) => s + g.kg * 2.20462 * ((g.ebc / 1.97 + 0.76) / 1.3546), 0) / gal;
  const ebc = 1.4922 * Math.pow(mcu, 0.6859) * 1.97;

  return { og, fg, abv: abv(og, fg) ?? 0, ibu, ebc };
}
