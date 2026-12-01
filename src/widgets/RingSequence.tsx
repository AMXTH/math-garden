import type { WidgetProps } from './types';

export type RingValue = { revealed: number };
type P = { values: number[]; showOpposites?: boolean; label?: string };

/** Places a sequence evenly round a circle (e.g. 24 Fibonacci digital roots, 15° apart). Opposite pairs can be joined. */
export function RingSequence({ value, onChange, readOnly, values, showOpposites = false }: WidgetProps<RingValue, P>) {
  const n = values.length, C = 140, R = 112;
  const pt = (i: number, r = R) => { const a = (i / n) * Math.PI * 2; return [C + r * Math.sin(a), C - r * Math.cos(a)] as const; };
  const shown = Math.min(value.revealed, n);
  const half = n / 2;
  return (
    <div className="widget">
      <svg viewBox="0 0 280 280" style={{ maxWidth: 320, margin: '0 auto' }} aria-label={`${n} values around a circle`}>
        <circle cx={C} cy={C} r={R} fill="none" stroke="var(--line)" strokeWidth={2} />
        {showOpposites && Number.isInteger(half) && Array.from({ length: half }, (_, i) => {
          if (i >= shown || i + half >= shown) return null;
          const [x1, y1] = pt(i), [x2, y2] = pt(i + half);
          const sum = values[i] + values[i + half];
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={sum % 9 === 0 ? 'var(--signal)' : 'var(--muted)'} strokeWidth={1.6} strokeOpacity={0.7} />;
        })}
        {values.map((v, i) => {
          const [x, y] = pt(i);
          const on = i < shown;
          return (
            <g key={i}>
              <circle cx={x} cy={y} r={11} fill={on ? (v === 9 ? 'var(--ink)' : 'var(--card)') : 'var(--paper-2)'} stroke="var(--ink)" strokeWidth={on ? 2 : 1} />
              {on && <text x={x} y={y + 4.5} textAnchor="middle" fontSize={12} fontWeight={800} fill={v === 9 ? 'var(--paper)' : 'var(--ink)'}>{v}</text>}
            </g>
          );
        })}
      </svg>
      {!readOnly && (
        <div className="widget-controls">
          <button type="button" className="chip-btn" disabled={shown >= n} onClick={() => onChange({ revealed: shown + 1 })}>Next</button>
          <button type="button" className="chip-btn alt" disabled={shown >= n} onClick={() => onChange({ revealed: n })}>Show all</button>
        </div>
      )}
    </div>
  );
}
