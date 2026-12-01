export function Stepper({ label, value, onChange, min = -Infinity, max = Infinity, step = 1, decLabel, incLabel, format }:
  { label: string; value: number; onChange: (v: number) => void; min?: number; max?: number; step?: number; decLabel?: string; incLabel?: string; format?: (v: number) => string }) {
  return (
    <div className="stepper" role="group" aria-label={label}>
      <button type="button" aria-label={decLabel ?? `Decrease ${label}`} disabled={value - step < min} onClick={() => onChange(value - step)}>−</button>
      <span className="label">{format ? format(value) : value}</span>
      <button type="button" aria-label={incLabel ?? `Increase ${label}`} disabled={value + step > max} onClick={() => onChange(value + step)}>+</button>
    </div>
  );
}
