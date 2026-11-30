import { describe, expect, it } from "vitest";
import { coverSizeIn, spineTextAllowed, spineWidthIn } from "../book/kdp";

describe("misure KDP", () => {
  it("calcola il dorso dalla carta bianca", () => {
    expect(spineWidthIn(150)).toBeCloseTo(0.3378, 4);
  });
  it("calcola la copertina con abbondanza", () => {
    const c = coverSizeIn(150);
    expect(c.w).toBeCloseTo(14.5878, 4);
    expect(c.h).toBeCloseTo(10.25, 4);
  });
  it("ammette il testo sul dorso solo sopra le 79 pagine", () => {
    expect(spineTextAllowed(79)).toBe(false);
    expect(spineTextAllowed(80)).toBe(true);
  });
});
