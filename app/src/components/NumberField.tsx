import { useId } from "react";
import { parseIt } from "../../../shared/formulas";

/** Campo numerico che accetta la virgola ("1,050") e il punto. */
export function NumberField({ label, value, onChange, hint }: { label: string; value: string; onChange: (v: string) => void; hint?: string }) {
  const id = useId();
  const invalid = value.trim() !== "" && parseIt(value) === null;
  return (
    <div className="nf">
      <label htmlFor={id}>{label}</label>
      <input id={id} type="text" inputMode="decimal" autoComplete="off" value={value} aria-invalid={invalid} onChange={(e) => onChange(e.target.value)} />
      {invalid ? <small className="err">Scrivi un numero, per esempio 1,050</small> : hint ? <small>{hint}</small> : null}
    </div>
  );
}

export const num = (s: string) => parseIt(s);
