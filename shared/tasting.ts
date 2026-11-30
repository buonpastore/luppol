/** Parametri di degustazione, gli stessi della sezione Degustazioni di BrewPastore. */
export interface TastingScale { label: string; anchors: [string, string, string] }

export const TASTING_SCALES: TastingScale[] = [
  { label: "Aspetto", anchors: ["Limpida", "Velata", "Torbida"] },
  { label: "Schiuma", anchors: ["Scarsa", "Persistente", "Cremosa"] },
  { label: "Gusto", anchors: ["Secco", "Equilibrato", "Dolce"] },
  { label: "Amaro", anchors: ["Basso", "Medio", "Alto"] },
  { label: "Corpo", anchors: ["Leggero", "Medio", "Pieno"] },
  { label: "Bollicine", anchors: ["Poche", "Giuste", "Tante"] },
  { label: "Finale", anchors: ["Corto", "Medio", "Lungo"] },
];

export const AROMAS = ["Luppolato", "Maltato", "Fruttato", "Speziato"];
