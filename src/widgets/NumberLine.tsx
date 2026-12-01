import { useRef } from 'react';
import type { WidgetProps } from './types';

type Mark = { at: number; label?: string; color?: string };
type P = { min?: number; max?: number; step?: number; denominator?: number; maxPoints?: number; marks?: Mark[]; jumps?: [number, number][]; labelEvery?: number; showReadout?: boolean };
export type NumberLineValue = { points: number[] };

const round = (x: number) => Math.round(x * 1e9) / 1e9;

export function NumberLine({ value, onChange, readOnly, min = 0, max = 1, step = 0.25, denominator, maxPoints = 1, marks = [], jumps = [], labelEvery = 1, showReadout = true }: WidgetProps<NumberLineValue, P>) {
  const svgRef = useRef<SVGSVGElement>(null);
  const W = 340, PAD = 24, Y = 56;
  const x = (v: number) => PAD + ((v - min) / (max - min)) * (W - 2 * PAD);
  const snap = (v: number) => round(Math.min(max, Math.max(min, min + Math.round((v - min) / step) * step)));
  const nTicks = Math.round((max - min) / step);
  const fmt = (v: number) => {
    if (denominator) { const k = Math.round(v * denominator); return k % denominator === 0 ? `${k / denominator}` : `${k}/${denominator}`; }
    return `${round(v)}`;
  };
  const fromClient = (clientX: number) => {
    const r = svgRef.current!.getBoundingClientRect();
    const sx = ((clientX - r.left) / r.width) * W;
    return snap(min + ((sx - PAD) / (W - 2 * PAD)) * (max - min));
  };
  const place = (v: number) => {
    if (readOnly) return;
    const pts = maxPoints === 1 ? [v] : [...value.points, v].slice(-maxPoints);
    onChange({ points: pts });
  };
  const dragging = useRef(false);
  const move = (dir: 1 | -1) => {
    const last = value.points.length ? value.points[value.points.length - 1] : min;
    const v = snap(last + dir * step);
    const pts = value.points.length ? [...value.points.slice(0, -1), v] : [v];
    onChange({ points: pts });
  };
  const current = value.points[value.points.length - 1];
  return (
    <div className="widget">
      <svg ref={svgRef} viewBox={`0 0 ${W} 96`} aria-label="number line"
        onPointerDown={(e) => { if (readOnly) return; dragging.current = true; (e.target as Element).setPointerCapture?.(e.pointerId); place(fromClient(e.clientX)); }}
        onPointerMove={(e) => { if (!dragging.current || readOnly) return; const v = fromClient(e.clientX); if (v !== current) onChange({ points: [...value.points.slice(0, -1), v] }); }}
        onPointerUp={() => { dragging.current = false; }}
        style={{ touchAction: 'none', cursor: readOnly ? 'default' : 'pointer' }}>
        <rect x={0} y={0} width={W} height={96} fill="transparent" />
        <line x1={PAD - 8} x2={W - PAD + 8} y1={Y} y2={Y} stroke="var(--ink)" strokeWidth={3} strokeLinecap="round" />
        {Array.from({ length: nTicks + 1 }, (_, i) => {
          const v = round(min + i * step);
          const major = i % labelEvery === 0;
          return (
            <g key={i}>
              <line x1={x(v)} x2={x(v)} y1={Y - (major ? 10 : 6)} y2={Y + (major ? 10 : 6)} stroke="var(--ink)" strokeWidth={2} />
              {major && <text x={x(v)} y={Y + 30} textAnchor="middle" fontSize={nTicks > 12 ? 10 : 13} fontWeight={600} fill="var(--muted)">{fmt(v)}</text>}
            </g>
          );
        })}
        {jumps.map(([a, b], i) => {
          const xa = x(a), xb = x(b), h = Math.min(40, Math.abs(xb - xa) / 2 + 10);
          return <path key={i} d={`M${xa},${Y - 6} Q${(xa + xb) / 2},${Y - 6 - h} ${xb},${Y - 6}`} fill="none" stroke="var(--cobalt)" strokeWidth={2.5} markerEnd="" />;
        })}
        {marks.map((m, i) => (
          <g key={i}>
            <circle cx={x(m.at)} cy={Y} r={7} fill={m.color ?? 'var(--cobalt)'} />
            {m.label && <text x={x(m.at)} y={Y - 16} textAnchor="middle" fontSize={13} fontWeight={700} fill={m.color ?? 'var(--cobalt)'}>{m.label}</text>}
          </g>
        ))}
        {value.points.map((p, i) => (
          <g key={i}>
            <circle cx={x(p)} cy={Y} r={12} fill="var(--signal)" stroke="var(--card)" strokeWidth={3} />
            <path d={`M${x(p)},${Y - 14} l-6,-9 h12 z`} fill="var(--signal)" />
          </g>
        ))}
      </svg>
      {showReadout && <div className="widget-readout" aria-live="polite">{current === undefined ? 'Tap the line' : fmt(current)}</div>}
      {!readOnly && (
        <div className="widget-controls">
          <button type="button" className="icon-btn" aria-label="Move left" onClick={() => move(-1)}>←</button>
          <button type="button" className="icon-btn" aria-label="Move right" onClick={() => move(1)}>→</button>
        </div>
      )}
    </div>
  );
}
