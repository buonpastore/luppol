import stylesJson from "../data/styles.json";
import pairingsJson from "../data/pairings.json";
import quotesJson from "../data/quotes.json";
import type { Pairing, Quote, StyleEntry } from "./types";

export const styles = stylesJson as StyleEntry[];
export const pairings = pairingsJson as Pairing[];
export const quotes = quotesJson as Quote[];
import recipesJson from "../data/recipes.json";
import type { Recipe } from "./types";
export const recipes = recipesJson as Recipe[];
