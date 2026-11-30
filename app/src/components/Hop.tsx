import { hopSvg } from "../../../shared/hop";

/** Il luppolo del libro. ink e gap accettano colori o variabili CSS. */
export function Hop({ size, ink, gap, className }: { size: number; ink: string; gap: string; className?: string }) {
  return <span className={className} dangerouslySetInnerHTML={{ __html: hopSvg(size, ink, gap, "px") }} />;
}
