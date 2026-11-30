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
