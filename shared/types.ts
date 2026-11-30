export type Range = [number, number];

export interface StyleEntry {
  id: string;
  name: string;
  ferm: string;
  origin: string;
  og?: Range; fg?: Range; abv?: Range; ibu?: Range; ebc?: Range; co2?: Range;
  look: string; aroma: string; taste: string;
  story?: string;
  /** Famiglia degli abbinamenti (Pairing.family). */
  pairingFamily?: string;
}

export type Course = "antipasto" | "primo" | "secondo" | "dolce";
export interface Dish { name: string; why: string }
export interface Pairing { family: string; intro: string; dishes: Record<Course, Dish[]> }

export type QuoteCategory = "curiosita" | "consiglio" | "storia" | "proverbio";
export interface Quote { id: string; category: QuoteCategory; text: string }

export interface Grain { name: string; kg: number; pkl: number; ebc: number }
export interface Hop { name: string; g: number; alpha: number; min: number; use: "bollitura" | "whirlpool" | "dry hop" }
export interface Recipe {
  id: string;
  name: string;
  styleId: string;
  batchL: number;
  efficiency: number;
  boilMin: number;
  grains: Grain[];
  hops: Hop[];
  yeast: { name: string; attenuation: number };
  mash: { tempC: number; min: number }[];
  fermTempC: number;
  co2Vol: number;
  description: string;
  notes: string;
}
export interface RecipeStats { og: number; fg: number; abv: number; ibu: number; ebc: number }
