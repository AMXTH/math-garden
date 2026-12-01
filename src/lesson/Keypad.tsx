/** On-screen keypad: Android's numeric keyboard has no "/" key, so fractions get their own pad. */
export function Keypad({ value, onChange, allowFraction, allowDecimal = true, allowNegative, disabled }:
  { value: string; onChange: (v: string) => void; allowFraction?: boolean; allowDecimal?: boolean; allowNegative?: boolean; disabled?: boolean }) {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', allowFraction ? '/' : allowDecimal ? '.' : '', '0', '⌫'];
  const extra = [allowFraction && allowDecimal ? '.' : '', allowNegative ? '−' : '', allowFraction ? ' ' : ''].filter(Boolean);
  const press = (k: string) => {
    if (disabled) return;
    if (k === '⌫') return onChange(value.slice(0, -1));
    if (k === '−') return onChange(value.startsWith('-') ? value.slice(1) : '-' + value);
    if (value.length >= 12) return;
    onChange(value + k);
  };
  return (
    <div className="keypad-wrap">
      <div className="answer-display" aria-live="polite" aria-label="your answer">
        {value ? value.replace(/-/g, '−') : <span className="muted">{allowFraction ? 'e.g. 3/4' : 'Your answer'}</span>}
        {value && !disabled && <button type="button" className="clear" aria-label="Clear" onClick={() => onChange('')}>×</button>}
      </div>
      <div className="keypad">
        {keys.map((k, i) => k ? (
          <button key={i} type="button" aria-label={`key ${k}`} disabled={disabled} onClick={() => press(k)} className={k === '/' ? 'accent' : ''}>{k}</button>
        ) : <span key={i} />)}
        {extra.map((k) => (
          <button key={k} type="button" aria-label={k === ' ' ? 'key space' : `key ${k}`} disabled={disabled} onClick={() => press(k)} className="wide">{k === ' ' ? 'space (for 1 1/2)' : k}</button>
        ))}
      </div>
    </div>
  );
}
