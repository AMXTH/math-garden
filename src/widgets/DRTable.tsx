import { digitalRoot } from '../math/digitalRoot';
import type { WidgetProps } from './types';

export type DRTableValue = { revealed: boolean[][] };
export type DRHighlight = 'none' | 'nine' | 'mirror' | '369' | '124875' | 'color' | 'diagonal';
type P = { size?: number; highlight?: DRHighlight; showProducts?: boolean; revealAllButton?: boolean };

const PALETTE: Record<number, string> = {
  1: '#F0412A', 2: '#F28A2E', 3: '#F2DE8A', 4: '#C9D8A6', 5: '#5FB58A', 6: '#6FB7D9', 7: '#2F5BEA', 8: '#8E6FD8', 9: '#141414',
};
const MIRROR: Record<number, string> = { 1: '#F0412A', 8: '#F0412A', 2: '#2F5BEA', 7: '#2F5BEA', 3: '#E0B92E', 6: '#E0B92E', 4: '#5FB58A', 5: '#5FB58A' };

export const emptyReveal = (size = 9) => Array.from({ length: size }, () => Array(size).fill(false));

export function DRTable({ value, onChange, readOnly, size = 9, highlight = 'none', revealAllButton = true }: WidgetProps<DRTableValue, P>) {
  const reveal = (i: number, j: number) => {
    if (readOnly) return;
    const next = value.revealed.map((r) => [...r]);
    next[i][j] = true;
    onChange({ revealed: next });
  };
  const all = value.revealed.every((r) => r.every(Boolean));
  const styleFor = (i: number, j: number, v: number): React.CSSProperties => {
    const row = i + 1;
    switch (highlight) {
      case 'color': return { background: PALETTE[v], color: v === 3 || v === 4 ? '#141414' : '#fff' };
      case 'nine': return v === 9 ? { background: 'var(--ink)', color: 'var(--paper)' } : {};
      case '369': return v % 3 === 0 ? { background: v === 9 ? 'var(--ink)' : 'var(--signal)', color: '#fff' } : {};
      case '124875': return v % 3 !== 0 ? { background: 'var(--cobalt)', color: '#fff' } : {};
      case 'mirror': return row !== 9 ? { background: MIRROR[row], color: '#fff' } : { background: 'var(--ink)', color: 'var(--paper)' };
      case 'diagonal': return i === j ? { background: 'var(--signal)', color: '#fff' } : i + j === size - 2 ? { background: 'var(--cobalt)', color: '#fff' } : {};
      default: return { background: 'var(--card)', boxShadow: 'inset 0 0 0 1.5px var(--line)' };
    }
  };
  return (
    <div className="widget">
      <div className="dr-grid" style={{ gridTemplateColumns: `repeat(${size + 1}, 1fr)` }} role="grid" aria-label="digital root times table">
        <div className="dr-head">×</div>
        {Array.from({ length: size }, (_, j) => <div key={j} className="dr-head">{j + 1}</div>)}
        {Array.from({ length: size }, (_, i) => (
          <div key={i} style={{ display: 'contents' }} role="row">
            <div className="dr-head">{i + 1}</div>
            {Array.from({ length: size }, (_, j) => {
              const v = digitalRoot((i + 1) * (j + 1));
              const shown = value.revealed[i]?.[j];
              return (
                <button key={j} type="button" className="dr-cell" aria-label={`${i + 1} times ${j + 1}`}
                  style={shown ? styleFor(i, j, v) : undefined} onClick={() => reveal(i, j)}>
                  {shown ? v : ''}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      {revealAllButton && !readOnly && !all && (
        <div className="widget-controls">
          <button type="button" className="chip-btn alt" onClick={() => onChange({ revealed: value.revealed.map((r) => r.map(() => true)) })}>Fill in the rest</button>
        </div>
      )}
    </div>
  );
}
