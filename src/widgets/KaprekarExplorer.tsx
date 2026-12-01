import { kaprekarOrbit, kStep, pad } from '../math/kaprekar';
import type { WidgetProps } from './types';
import { Stepper } from './Stepper';

export type KapValue = { width: number; start: string; shown: number };
type P = { lockWidth?: boolean; highlightPairs?: boolean; maxWidth?: number };

const PAIR_COLORS = ['#F0412A', '#2F5BEA', '#E0B92E', '#5FB58A', '#8E6FD8'];

/** Colors a result's digits: mirrored positions whose digits sum to 9 share a color; a center 9 is ringed. */
function Digits({ s, highlight }: { s: string; highlight: boolean }) {
  const w = s.length;
  return (
    <span className="kap-digits">
      {s.split('').map((d, i) => {
        const j = w - 1 - i;
        const center = i === j;
        const paired = !center && Number(d) + Number(s[j]) === 9;
        const style = highlight && paired ? { color: '#fff', background: PAIR_COLORS[Math.min(i, j) % PAIR_COLORS.length] } : undefined;
        return <span key={i} className={`kd ${highlight && center && d === '9' ? 'center' : ''}`} style={style}>{d}</span>;
      })}
    </span>
  );
}

export function KaprekarExplorer({ value, onChange, readOnly, lockWidth, highlightPairs = false, maxWidth = 9 }: WidgetProps<KapValue, P>) {
  const { width } = value;
  const startNum = Number(value.start.padStart(width, '0').slice(-width)) || 0;
  const orbit = kaprekarOrbit(startNum, width);
  const steps = orbit.path.slice(0, Math.min(value.shown, orbit.path.length));
  const done = value.shown >= orbit.path.length;
  const rest = orbit.cycle.length === 1;
  return (
    <div className="widget kap">
      {!readOnly && (
        <div className="widget-controls" style={{ marginTop: 0, marginBottom: 10 }}>
          {!lockWidth && <Stepper label="digits" value={width} min={2} max={maxWidth} format={(v) => `${v} digits`} onChange={(w) => onChange({ width: w, start: value.start.slice(0, w), shown: 1 })} />}
          <input className="num-input" inputMode="numeric" aria-label="starting number" value={value.start} maxLength={width}
            onChange={(e) => onChange({ ...value, start: e.target.value.replace(/\D/g, '').slice(0, width), shown: 1 })} />
        </div>
      )}
      <ol className="kap-steps">
        {steps.map((n, i) => {
          const s = pad(n, width);
          const ds = s.split('').sort();
          const big = [...ds].reverse().join(''), small = ds.join('');
          const next = i + 1 < orbit.path.length || done ? pad(kStep(n, width), width) : '';
          return (
            <li key={i}>
              <span className="kap-from"><Digits s={s} highlight={highlightPairs && i > 0} /></span>
              {i + 1 < steps.length || done ? (
                <span className="kap-sub small muted">{big} − {small} = {next}</span>
              ) : null}
            </li>
          );
        })}
      </ol>
      <div className="widget-readout" aria-live="polite">
        {done ? (orbit.cycle[0] === 0 && rest ? 'All digits alike: it collapses to 0.' : rest ? `Rests at ${pad(orbit.cycle[0], width)} — it maps to itself.` : `Loops through ${orbit.cycle.length} numbers forever.`) : ' '}
      </div>
      {!readOnly && (
        <div className="widget-controls">
          <button type="button" className="chip-btn" disabled={done} onClick={() => onChange({ ...value, shown: value.shown + 1 })}>Next step</button>
          <button type="button" className="chip-btn alt" disabled={done} onClick={() => onChange({ ...value, shown: orbit.path.length })}>Run to the end</button>
        </div>
      )}
    </div>
  );
}
