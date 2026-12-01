import { litPieces, resizePieces, togglePiece, type FracValue, type WidgetProps } from './types';
import { Stepper } from './Stepper';

type P = { maxParts?: number; lockParts?: boolean; showLabel?: boolean; color?: string };

function slice(cx: number, cy: number, r: number, a0: number, a1: number) {
  const p = (a: number) => [cx + r * Math.sin(a), cy - r * Math.cos(a)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return `M${cx},${cy} L${x0},${y0} A${r},${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1},${y1} Z`;
}

export function FractionCircle({ value, onChange, readOnly, maxParts = 12, lockParts, showLabel = true, color = 'var(--signal)' }: WidgetProps<FracValue, P>) {
  const { parts, shaded } = value;
  const lit = new Set(litPieces(value));
  const tap = (i: number) => { if (!readOnly) onChange(togglePiece(value, i)); };
  const T = Math.PI * 2;
  return (
    <div className="widget">
      <svg viewBox="0 0 240 240" style={{ maxWidth: 260, margin: '0 auto' }} aria-label={`fraction circle showing ${shaded} of ${parts}`}>
        {parts === 1 ? (
          <circle className="seg" role="button" tabIndex={0} aria-label="piece 1 of 1" cx={120} cy={120} r={110}
            fill={lit.has(0) ? color : 'var(--paper-2)'} aria-pressed={lit.has(0)} stroke="var(--ink)" strokeWidth={3} onClick={() => tap(0)} />
        ) : Array.from({ length: parts }, (_, i) => (
          <path key={i} className="seg" role="button" tabIndex={readOnly ? -1 : 0} aria-label={`piece ${i + 1} of ${parts}`}
            d={slice(120, 120, 110, (i * T) / parts, ((i + 1) * T) / parts)}
            fill={lit.has(i) ? color : 'var(--paper-2)'} aria-pressed={lit.has(i)} stroke="var(--ink)" strokeWidth={3} strokeLinejoin="round"
            onClick={() => tap(i)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && tap(i)} />
        ))}
      </svg>
      {showLabel && <div className="widget-readout" aria-live="polite">{shaded}/{parts}</div>}
      {!lockParts && !readOnly && (
        <div className="widget-controls">
          <Stepper label="pieces" value={parts} min={1} max={maxParts} decLabel="Fewer pieces" incLabel="More pieces"
            onChange={(p) => onChange(resizePieces(value, p))} />
        </div>
      )}
    </div>
  );
}
