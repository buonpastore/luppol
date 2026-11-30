/**
 * Cono di luppolo stilizzato: sagoma piena con scaglie a punta separate da sottili spazi.
 * Disegnato a mano in coordinate (viewBox 200×260), nessuna immagine esterna.
 * ink = colore delle scaglie, gap = colore degli spazi tra le scaglie (lo sfondo).
 * I colori vanno anche come variabili CSS (es. "var(--cream)"): sono scritti in style.
 */
export function hopSvg(width: number, ink: string, gap: string, unit: "in" | "px" | "em" = "in"): string {
  const parts: string[] = [];
  /** Scaglia a punta verso il basso: base arrotondata in alto (y), punta in basso (y + h). */
  const bract = (cx: number, y: number, w: number, h: number, tilt = 0) => {
    const l = cx - w / 2, r = cx + w / 2;
    const d = `M ${l} ${y} C ${l} ${y + h * 0.55} ${cx - w * 0.12} ${y + h * 0.85} ${cx} ${y + h} C ${cx + w * 0.12} ${y + h * 0.85} ${r} ${y + h * 0.55} ${r} ${y} C ${r - w * 0.2} ${y - h * 0.18} ${l + w * 0.2} ${y - h * 0.18} ${l} ${y} Z`;
    parts.push(`<path d="${d}" transform="rotate(${tilt} ${cx} ${y})" style="fill:${ink};stroke:${gap}" stroke-width="4.5" stroke-linejoin="round"/>`);
  };

  // Righe dal basso verso l'alto: le scaglie superiori coprono la base di quelle inferiori.
  // [y della base, numero di scaglie, larghezza riga, larghezza scaglia, altezza scaglia]
  const rows: [number, number, number, number, number][] = [
    [204, 2, 22, 24, 40],
    [184, 3, 58, 28, 44],
    [162, 4, 104, 32, 48],
    [138, 5, 140, 33, 50],
    [114, 5, 150, 35, 50],
    [92, 4, 128, 40, 50],
    [72, 3, 88, 42, 48],
  ];
  for (const [y, n, rowW, w, h] of rows) {
    for (let i = 0; i < n; i++) {
      const t = n === 1 ? 0.5 : i / (n - 1);
      const cx = 100 - rowW / 2 + t * rowW;
      const tilt = (t - 0.5) * -34; // le scaglie ai lati si aprono verso l'esterno
      bract(cx, y, w, h, tilt);
    }
  }
  // Ciuffo: due foglie larghe che si aprono ai lati, sopra le prime scaglie
  parts.push(`<path d="M 100 62 C 74 36 36 34 8 66 C 42 76 78 74 100 62 Z" style="fill:${ink};stroke:${gap}" stroke-width="4.5" stroke-linejoin="round"/>`);
  parts.push(`<path d="M 100 62 C 126 36 164 34 192 66 C 158 76 122 74 100 62 Z" style="fill:${ink};stroke:${gap}" stroke-width="4.5" stroke-linejoin="round"/>`);
  // Scaglia centrale in alto, più grande
  bract(100, 56, 48, 58);
  // Gambo
  const stem = `<path d="M 99 52 C 98 34 100 22 110 10" style="fill:none;stroke:${ink}" stroke-width="9" stroke-linecap="round"/>`;

  return `<svg viewBox="0 0 200 260" width="${width}${unit}" height="${+(width * 1.3).toFixed(3)}${unit}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cono di luppolo">${stem}${parts.join("")}</svg>`;
}
