/** Formule di birrificazione condivise da libro e app. Valori e formule ripresi da BrewPastore. */

/** Legge un numero scritto all'italiana ("1,050") o all'inglese ("1.050"). */
export function parseIt(s: string): number | null {
  const t = s.trim().replace(",", ".");
  if (!/^-?\d+(\.\d+)?$|^-?\.\d+$/.test(t)) return null;
  return Number(t);
}

export function fmtIt(n: number, decimals: number): string {
  return n.toLocaleString("it-IT", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

export function abv(og: number, fg: number): number | null {
  return fg < og ? (og - fg) * 131.25 : null;
}

export function apparentAttenuation(og: number, fg: number): number | null {
  return fg < og && og > 1 ? ((og - fg) / (og - 1)) * 100 : null;
}

export const plato = (sg: number) => 259 - 259 / sg;
export const sgFromPlato = (p: number) => 259 / (259 - p);

/** CO2 già disciolta nella birra (volumi) alla temperatura massima di fermentazione. */
export function residualCo2(tempC: number): number {
  const f = (tempC * 9) / 5 + 32;
  return 3.0378 - 0.050062 * f + 0.00026555 * f * f;
}

/** Grammi per litro per 1 volume di CO2. */
export const PRIMING_FACTORS = { saccarosio: 3.94, destrosio: 4.3, miele: 4.8, dme: 5.6 } as const;
export type PrimingSugar = keyof typeof PRIMING_FACTORS;

export function primingGrams(volumeL: number, targetVol: number, tempC: number, sugar: PrimingSugar): number {
  const needed = Math.max(0, targetVol - residualCo2(tempC));
  return needed * PRIMING_FACTORS[sugar] * Math.max(0, volumeL);
}

const hydroPoly = (tempC: number) => {
  const t = (tempC * 9) / 5 + 32;
  return 1.00130346 - 0.000134722124 * t + 0.00000204052596 * t * t - 0.00000000232820948 * t ** 3;
};

/** Densità corretta per la temperatura del campione (densimetro tarato a calibC). */
export function hydrometerCorrection(sg: number, tempC: number, calibC = 20): number {
  return (sg * hydroPoly(tempC)) / hydroPoly(calibC);
}

/** Efficienza d'impianto in %. pkl = punti di densità per kg per litro. */
export function efficiency(og: number, volumeL: number, fermentables: { kg: number; pkl: number }[]): number | null {
  const max = fermentables.reduce((s, x) => s + x.kg * x.pkl, 0);
  return max > 0 && og > 1 ? (((og - 1) * 1000 * volumeL) / max) * 100 : null;
}

/** Calorie in 33 cl (formula ASBC, come in BrewPastore). */
export function calories33cl(og: number, fg: number): number {
  const a = abv(og, fg) ?? 0;
  const abw = (0.79 * a) / fg;
  const re = 0.1808 * plato(og) + 0.8192 * plato(fg);
  return (6.9 * abw + 4 * (re - 0.1)) * fg * 3.3;
}

export const barToPsi = (bar: number) => bar * 14.5038;
