import type { WidgetProps } from './types';
import { Stepper } from './Stepper';

export type WrapValue = { n: number; k: number };
type P = { lockN?: boolean; lockK?: boolean; maxN?: number; maxK?: number; showNumbers?: boolean };

/** n points on a circle; a chord joins each i to k·i (wrapping round). Times-tables on a circle. */
export function CircleWrap({ value, onChange, readOnly, lockN, lockK, maxN = 60, maxK = 20, showNumbers }: WidgetProps<WrapValue, P>) {
  const { n, k } = value, R = 110, C = 130;
  const pt = (i: number) => { const a = (i / n) * Math.PI * 2; return [C + R * Math.sin(a), C - R * Math.cos(a)]; };
  const labels = showNumbers ?? n <= 12;
  return (
    <div className="widget">
      <svg viewBox="0 0 260 260" style={{ maxWidth: 300, margin: '0 auto' }} aria-label={`${n} points, each joined to ${k} times itself`}>
        <circle cx={C} cy={C} r={R} fill="none" stroke="var(--line)" strokeWidth={2} />
        {Array.from({ length: n }, (_, i) => {
          const [x1, y1] = pt(i), [x2, y2] = pt((i * k) % n);
          return <line key={i} className="chord" x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--signal)" strokeWidth={n > 30 ? 1.2 : 2} strokeOpacity={0.85} />;
        })}
        {Array.from({ length: n }, (_, i) => {
          const [x, y] = pt(i);
          return (
            <g key={i}>
              <circle cx={x} cy={y} r={labels ? 9 : 2.5} fill={labels ? 'var(--card)' : 'var(--ink)'} stroke="var(--ink)" strokeWidth={labels ? 2 : 0} />
              {labels && <text x={x} y={y + 4} textAnchor="middle" fontSize={10} fontWeight={800} fill="var(--ink)">{i}</text>}
            </g>
          );
        })}
      </svg>
      {!readOnly && (
        <div className="widget-controls">
          {!lockN && <Stepper label="points" value={n} min={3} max={maxN} step={n > 20 ? 10 : 1} format={(v) => `${v} pts`} onChange={(v) => onChange({ ...value, n: v })} />}
          {!lockK && <Stepper label="multiplier" value={k} min={0} max={maxK} format={(v) => `× ${v}`} onChange={(v) => onChange({ ...value, k: v })} />}
        </div>
      )}
    </div>
  );
}
