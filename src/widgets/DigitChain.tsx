import { digitSumChain } from '../math/digitalRoot';
import type { WidgetProps } from './types';

export type ChainValue = { n: number; shown: number };
type P = { editable?: boolean };

/** Shows the add-the-digits routine one step at a time: 4738 → 4+7+3+8 = 22 → 2+2 = 4. */
export function DigitChain({ value, onChange, readOnly, editable = true }: WidgetProps<ChainValue, P>) {
  const chain = digitSumChain(value.n);
  const shown = Math.min(value.shown, chain.length);
  const done = shown >= chain.length;
  return (
    <div className="widget">
      {editable && !readOnly && (
        <div className="widget-controls" style={{ marginTop: 0, marginBottom: 12 }}>
          <input className="num-input" inputMode="numeric" aria-label="your number" value={value.n}
            onChange={(e) => { const v = parseInt(e.target.value.replace(/\D/g, '').slice(0, 12) || '0', 10); onChange({ n: v, shown: 1 }); }} />
        </div>
      )}
      <div className="chain" aria-live="polite">
        {chain.slice(0, shown).map((x, i) => (
          <span key={i} style={{ display: 'contents' }}>
            {i > 0 && <span className="arrow">→</span>}
            <span className={i === chain.length - 1 && done ? 'final' : ''}>{x}</span>
          </span>
        ))}
      </div>
      {shown < chain.length && shown > 0 && (
        <div className="chain"><span className="sum">{String(chain[shown - 1]).split('').join(' + ')} = ?</span></div>
      )}
      {!readOnly && (
        <div className="widget-controls">
          <button type="button" className="chip-btn" disabled={done} onClick={() => onChange({ ...value, shown: shown + 1 })}>{done ? 'One digit left!' : 'Add the digits'}</button>
        </div>
      )}
    </div>
  );
}
