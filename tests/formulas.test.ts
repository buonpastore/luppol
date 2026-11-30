import { describe, expect, it } from "vitest";
import {
  abv, apparentAttenuation, barToPsi, calories33cl, efficiency, fmtIt, hydrometerCorrection,
  parseIt, plato, primingGrams, residualCo2, sgFromPlato,
} from "../shared/formulas";

describe("parseIt", () => {
  it("legge i numeri scritti all'italiana e all'inglese", () => {
    expect(parseIt("1,050")).toBe(1.05);
    expect(parseIt("1.050")).toBe(1.05);
    expect(parseIt(" 20,5 ")).toBe(20.5);
  });
  it("restituisce null per testo vuoto o non numerico", () => {
    expect(parseIt("")).toBeNull();
    expect(parseIt("abc")).toBeNull();
    expect(parseIt("1,2,3")).toBeNull();
  });
});

describe("fmtIt", () => {
  it("usa la virgola decimale", () => {
    expect(fmtIt(1.05, 3)).toBe("1,050");
  });
});

describe("abv e attenuazione", () => {
  it("calcola il grado alcolico", () => {
    expect(abv(1.05, 1.01)).toBeCloseTo(5.25, 2);
  });
  it("non dà valori negativi se FG >= OG", () => {
    expect(abv(1.01, 1.05)).toBeNull();
    expect(abv(1.05, 1.05)).toBeNull();
    expect(apparentAttenuation(1.01, 1.05)).toBeNull();
  });
  it("calcola l'attenuazione apparente", () => {
    expect(apparentAttenuation(1.05, 1.01)).toBeCloseTo(80, 1);
  });
});

describe("priming", () => {
  it("stima la CO2 residua a 20 °C", () => {
    expect(Math.abs(residualCo2(20) - 0.86)).toBeLessThan(0.02);
  });
  it("calcola i grammi di zucchero", () => {
    expect(Math.abs(primingGrams(20, 2.5, 20, "saccarosio") - 129)).toBeLessThan(2);
  });
  it("non è mai negativo", () => {
    expect(primingGrams(20, 0.5, 20, "saccarosio")).toBe(0);
  });
});

describe("correzione della densità", () => {
  it("non cambia alla temperatura di taratura", () => {
    expect(hydrometerCorrection(1.05, 20)).toBeCloseTo(1.05, 4);
  });
  it("aumenta a 40 °C", () => {
    expect(Math.abs(hydrometerCorrection(1.05, 40) - 1.0562)).toBeLessThan(0.0003);
  });
});

describe("altre formule", () => {
  it("calcola l'efficienza d'impianto", () => {
    expect(Math.abs(efficiency(1.05, 20, [{ kg: 4.5, pkl: 300 }])! - 74.1)).toBeLessThan(0.2);
    expect(efficiency(1.05, 20, [])).toBeNull();
  });
  it("converte plato e SG avanti e indietro", () => {
    expect(plato(sgFromPlato(12))).toBeCloseTo(12, 6);
  });
  it("converte bar in PSI", () => {
    expect(barToPsi(1)).toBeCloseTo(14.5038, 4);
  });
  it("stima le calorie in una plausibile fascia per 33 cl", () => {
    const c = calories33cl(1.05, 1.01);
    expect(c).toBeGreaterThan(130);
    expect(c).toBeLessThan(180);
  });
});
