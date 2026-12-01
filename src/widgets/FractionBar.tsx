import { litPieces, resizePieces, togglePiece, type FracValue, type WidgetProps } from './types';
import { Stepper } from './Stepper';

type P = { maxParts?: number; lockParts?: boolean; compareWith?: [number, number]; showLabel?: boolean; color?: string };

export function FractionBar({ value, onChange, readOnly, maxParts = 12, lockParts, compareWith, showLabel = true, color = 'var(--signal)' }: WidgetProps<FracValue, P>) {
  const W = 320, H = 64, gap = 0;
  const { parts, shaded } = value;
  const w = W / parts;
  const lit = new Set(litPieces(value));
  const tap = (i: number) => { if (!readOnly) onChange(togglePiece(value, i)); };
  return (
    <div className="widget">
      <svg viewBox={`-2 -2 ${W + 4} ${(compareWith ? H * 2 + 18 : H) + 4}`} aria-label={`fraction bar showing ${shaded} of ${parts}`}>
        {Array.from({ length: parts }, (_, i) => (
          <rect key={i} className="seg" role="button" tabIndex={readOnly ? -1 : 0} aria-label={`piece ${i + 1} of ${parts}`}
            x={i * w + gap} y={0} width={w - gap} height={H} rx={i === 0 || i === parts - 1 ? 10 : 0}
            fill={lit.has(i) ? color : 'var(--paper-2)'} aria-pressed={lit.has(i)} stroke="var(--ink)" strokeWidth={2.5}
            onClick={() => tap(i)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && tap(i)} />
        ))}
        {compareWith && (
          <g transform={`translate(0 ${H + 18})`} aria-label={`reference bar ${compareWith[0]} of ${compareWith[1]}`}>
            {Array.from({ length: compareWith[1] }, (_, i) => (
              <rect key={i} x={(i * W) / compareWith[1]} y={0} width={W / compareWith[1]} height={H}
                fill={i < compareWith[0] ? 'var(--cobalt)' : 'var(--paper-2)'} stroke="var(--ink)" strokeWidth={2.5} />
            ))}
          </g>
        )}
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
