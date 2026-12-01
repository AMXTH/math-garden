import type { WidgetProps } from './types';
import { Stepper } from './Stepper';

export type MachineValue = { input: number; history: [number, number][] };
type P = { rule: (x: number) => number; ruleLabel?: string; hidden?: boolean; min?: number; max?: number };

export function FunctionMachine({ value, onChange, readOnly, rule, ruleLabel = '?', hidden = true, min = 0, max = 20 }: WidgetProps<MachineValue, P>) {
  const last = value.history[value.history.length - 1];
  return (
    <div className="widget">
      <svg viewBox="0 0 320 130" aria-label="function machine">
        <rect x={20} y={40} width={60} height={50} rx={10} fill="var(--paper-2)" stroke="var(--ink)" strokeWidth={2.5} />
        <text x={50} y={72} textAnchor="middle" fontSize={20} fontWeight={800} fill="var(--ink)">{value.input}</text>
        <path d="M84,65 h22" stroke="var(--ink)" strokeWidth={3} markerEnd="url(#fm-arrow)" />
        <rect x={110} y={18} width={100} height={94} rx={16} fill="var(--ink)" />
        <circle cx={134} cy={38} r={6} fill="var(--signal)" /><circle cx={152} cy={38} r={6} fill="var(--butter)" /><circle cx={170} cy={38} r={6} fill="var(--cobalt)" />
        <text x={160} y={84} textAnchor="middle" fontSize={22} fontWeight={800} fill="var(--paper)">{hidden ? '?' : ruleLabel}</text>
        <path d="M214,65 h22" stroke="var(--ink)" strokeWidth={3} markerEnd="url(#fm-arrow)" />
        <rect x={240} y={40} width={60} height={50} rx={10} fill={last ? 'var(--signal)' : 'var(--paper-2)'} stroke="var(--ink)" strokeWidth={2.5} />
        <text x={270} y={72} textAnchor="middle" fontSize={20} fontWeight={800} fill={last ? '#fff' : 'var(--muted)'}>{last ? last[1] : '…'}</text>
        <defs><marker id="fm-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ink)" /></marker></defs>
      </svg>
      {!readOnly && (
        <div className="widget-controls">
          <Stepper label="input" value={value.input} min={min} max={max} onChange={(v) => onChange({ ...value, input: v })} />
          <button type="button" className="chip-btn" onClick={() => onChange({ ...value, history: [...value.history.filter((h) => h[0] !== value.input), [value.input, rule(value.input)]] })}>Run</button>
        </div>
      )}
      {value.history.length > 0 && (
        <table className="fm-history"><thead><tr><th>in</th><th>out</th></tr></thead>
          <tbody>{value.history.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody></table>
      )}
    </div>
  );
}
