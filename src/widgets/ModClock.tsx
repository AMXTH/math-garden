import type { WidgetProps } from './types';

export type ClockValue = { position: number; path: number[] };
type P = { n?: number; labels?: 'digits' | 'dr'; stepBy?: number; multiplyBy?: number; allowPick?: boolean; highlight?: number[] };

/** n points round a circle. In 'dr' mode the top position reads 9 (it is 0 on a mod-9 clock). */
export function ModClock({ value, onChange, readOnly, n = 9, labels = 'digits', stepBy, multiplyBy, allowPick = true, highlight = [] }: WidgetProps<ClockValue, P>) {
  const R = 100, C = 130;
  const label = (k: number) => (labels === 'dr' && k === 0 ? `${n}` : `${k}`);
  const pt = (k: number, r = R) => {
    const a = (k / n) * Math.PI * 2;
    return [C + r * Math.sin(a), C - r * Math.cos(a)] as const;
  };
  const go = (next: number) => onChange({ position: next, path: [...value.path, next] });
  const pathD = value.path.map((k, i) => { const [x, y] = pt(k, R); return `${i ? 'L' : 'M'}${x},${y}`; }).join(' ');
  return (
    <div className="widget">
      <svg viewBox="0 0 260 260" style={{ maxWidth: 300, margin: '0 auto' }} aria-label={`clock with ${n} positions`}>
        <circle cx={C} cy={C} r={R} fill="none" stroke="var(--line)" strokeWidth={10} />
        {value.path.length > 1 && <path d={pathD} fill="none" stroke="var(--cobalt)" strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round" />}
        {Array.from({ length: n }, (_, k) => {
          const [x, y] = pt(k);
          const on = k === value.position;
          const hl = highlight.includes(k) || (labels === 'dr' && k === 0 && highlight.includes(n));
          return (
            <g key={k} role={allowPick && !readOnly ? 'button' : undefined} aria-label={`position ${label(k)}`} style={{ cursor: allowPick && !readOnly ? 'pointer' : 'default' }}
              onClick={() => { if (allowPick && !readOnly) onChange({ position: k, path: [k] }); }}>
              <circle cx={x} cy={y} r={17} fill={on ? 'var(--signal)' : hl ? 'var(--butter)' : 'var(--card)'} stroke="var(--ink)" strokeWidth={2.5} />
              <text x={x} y={y + 5.5} textAnchor="middle" fontSize={16} fontWeight={800} fill={on ? '#fff' : 'var(--ink)'}>{label(k)}</text>
            </g>
          );
        })}
      </svg>
      <div className="widget-readout" aria-live="polite">{value.path.map(label).join(' → ')}</div>
      {!readOnly && (
        <div className="widget-controls">
          {stepBy !== undefined && <button type="button" className="chip-btn" onClick={() => go((value.position + stepBy) % n)}>+ {stepBy}</button>}
          {multiplyBy !== undefined && <button type="button" className="chip-btn" aria-label={`× ${multiplyBy}`} onClick={() => go((value.position * multiplyBy) % n)}>× {multiplyBy}</button>}
          <button type="button" className="chip-btn alt" onClick={() => onChange({ position: value.path[0] ?? 0, path: [value.path[0] ?? 0] })}>Reset</button>
        </div>
      )}
    </div>
  );
}
