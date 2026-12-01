import type { WidgetProps } from './types';

export type Side = { x: number; c: number };
export type BalanceValue = { left: Side; right: Side };
type P = { xValue?: number; ops?: ('sub1' | 'subx' | 'div' | 'add1')[]; varName?: string };

export const sideText = (s: Side, v = 'x') => {
  const parts: string[] = [];
  if (s.x) parts.push(`${s.x === 1 ? '' : s.x}${v}`);
  if (s.c || !s.x) parts.push(`${s.c}`);
  return parts.join(' + ');
};

function Pan({ side, cx, cy }: { side: Side; cx: number; cy: number }) {
  const items: { kind: 'x' | 'u' }[] = [...Array(Math.min(side.x, 12)).fill({ kind: 'x' }), ...Array(Math.min(side.c, 30)).fill({ kind: 'u' })];
  const boxes = items.filter((i) => i.kind === 'x').length;
  const units = items.length - boxes;
  return (
    <g>
      <path d={`M${cx - 62},${cy} h124 l-14,14 h-96 z`} fill="var(--ink)" />
      {Array.from({ length: boxes }, (_, i) => (
        <g key={`x${i}`} transform={`translate(${cx - 58 + (i % 4) * 30} ${cy - 30 - Math.floor(i / 4) * 30})`}>
          <rect width={26} height={26} rx={5} fill="var(--cobalt)" />
          <text x={13} y={18} textAnchor="middle" fontSize={14} fontWeight={800} fill="#fff">x</text>
        </g>
      ))}
      {Array.from({ length: units }, (_, i) => {
        const row = Math.floor(i / 6), col = i % 6;
        const baseY = boxes ? cy - 30 - Math.ceil(boxes / 4) * 30 : cy - 10;
        return <circle key={`u${i}`} cx={cx - 50 + col * 20} cy={baseY - row * 18 + (boxes ? 18 : 0)} r={8} fill="var(--signal)" />;
      })}
    </g>
  );
}

export function BalanceScale({ value, onChange, readOnly, xValue, ops = ['sub1', 'subx', 'div'], varName = 'x' }: WidgetProps<BalanceValue, P>) {
  const { left, right } = value;
  const weigh = (s: Side) => s.x * (xValue ?? 0) + s.c;
  const diff = xValue === undefined ? 0 : weigh(right) - weigh(left);
  const tilt = Math.max(-12, Math.min(12, diff * 2));
  const apply = (f: (s: Side) => Side) => onChange({ left: f(left), right: f(right) });
  const divisor = left.x > 1 ? left.x : right.x > 1 && left.x === 0 ? right.x : 0;
  const canDiv = divisor > 1 && [left.x, left.c, right.x, right.c].every((n) => n % divisor === 0);
  return (
    <div className="widget">
      <svg viewBox="0 0 340 230" aria-label="balance scale">
        <path d="M170,200 l-40,26 h80 z" fill="var(--ink)" />
        <rect x={166} y={60} width={8} height={142} fill="var(--ink)" />
        <g transform={`rotate(${tilt} 170 60)`} style={{ transition: 'transform .4s ease' }}>
          <rect x={40} y={56} width={260} height={8} rx={4} fill="var(--ink)" />
          <line x1={80} y1={64} x2={80} y2={170} stroke="var(--ink)" strokeWidth={2} />
          <line x1={260} y1={64} x2={260} y2={170} stroke="var(--ink)" strokeWidth={2} />
          <g transform={`rotate(${-tilt} 80 170)`}><Pan side={left} cx={80} cy={170} /></g>
          <g transform={`rotate(${-tilt} 260 170)`}><Pan side={right} cx={260} cy={170} /></g>
        </g>
        <circle cx={170} cy={60} r={9} fill="var(--signal)" />
      </svg>
      <div className="widget-readout" aria-label="equation">{sideText(left, varName)} = {sideText(right, varName)}</div>
      {!readOnly && (
        <div className="widget-controls">
          {ops.includes('sub1') && <button type="button" className="chip-btn" disabled={left.c < 1 || right.c < 1} onClick={() => apply((s) => ({ ...s, c: s.c - 1 }))}>− 1 from both</button>}
          {ops.includes('add1') && <button type="button" className="chip-btn alt" onClick={() => apply((s) => ({ ...s, c: s.c + 1 }))}>+ 1 to both</button>}
          {ops.includes('subx') && <button type="button" className="chip-btn" disabled={left.x < 1 || right.x < 1} onClick={() => apply((s) => ({ ...s, x: s.x - 1 }))}>− {varName} from both</button>}
          {ops.includes('div') && <button type="button" className="chip-btn" disabled={!canDiv} onClick={() => apply((s) => ({ x: s.x / divisor, c: s.c / divisor }))}>÷ both by {divisor > 1 ? divisor : '…'}</button>}
        </div>
      )}
    </div>
  );
}
