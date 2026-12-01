/** Misure di Amazon KDP per un cartaceo 7×10 in bianco e nero su carta crema (come la carta dell'illustrazione). */
export const TRIM = { w: 7, h: 10 } as const;
export const BLEED = 0.125;
const CREAM_PAPER_IN_PER_PAGE = 0.0025;

export const spineWidthIn = (pages: number) => pages * CREAM_PAPER_IN_PER_PAGE;
export const coverSizeIn = (pages: number) => ({ w: 2 * TRIM.w + spineWidthIn(pages) + 2 * BLEED, h: TRIM.h + 2 * BLEED });
export const spineTextAllowed = (pages: number) => pages > 79;
