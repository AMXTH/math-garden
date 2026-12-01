import { useState } from 'react';
import { ATLAS } from '../content/kaprekarAtlas';
import type { WidgetProps } from './types';

/** Read-only table of every Kaprekar attractor for widths 2–15. Tap a row to see the numbers. */
export function KaprekarAtlas(_: WidgetProps<unknown>) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="widget atlas">
      <table className="atlas-table">
        <thead><tr><th>Digits</th><th>Resting</th><th>Loops</th><th>Loop lengths</th></tr></thead>
        <tbody>
          {ATLAS.map((r) => {
            const lens = new Map<number, number>();
            for (const c of r.cycles) lens.set(c.length, (lens.get(c.length) ?? 0) + 1);
            const lenText = [...lens.entries()].sort((a, b) => a[0] - b[0]).map(([l, n]) => (n > 1 ? `${n}×${l}` : `${l}`)).join(', ') || '—';
            return [
              <tr key={r.width} className={open === r.width ? 'on' : ''} onClick={() => setOpen(open === r.width ? null : r.width)} aria-expanded={open === r.width}>
                <td>{r.width}</td><td>{r.fixed.length}</td><td>{r.cycles.length}</td><td>{lenText}</td>
              </tr>,
              open === r.width && (
                <tr key={`${r.width}-d`} className="atlas-detail"><td colSpan={4}>
                  {r.fixed.length > 0 && <p><strong>Resting:</strong> {r.fixed.join(', ')}</p>}
                  {r.cycles.map((c, i) => <p key={i}><strong>Loop of {c.length}:</strong> {c.join(' → ')}</p>)}
                </td></tr>
              ),
            ];
          })}
        </tbody>
      </table>
      <p className="small muted" style={{ marginTop: 8 }}>Computed exhaustively for every starting number. Tap a row to see the numbers.</p>
    </div>
  );
}
