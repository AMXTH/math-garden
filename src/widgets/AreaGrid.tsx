import type { WidgetProps } from './types';
import { Stepper } from './Stepper';

export type AreaValue = { rows: number; cols: number; shadedRows: number; shadedCols: number };
type P = { maxRows?: number; maxCols?: number; lockSize?: boolean; lockShading?: boolean; mode?: 'fraction' | 'count' };

/** Unit square cut into rows × cols. Shading some columns (red) and some rows (blue) shows multiplication as overlap. */
export function AreaGrid({ value, onChange, readOnly, maxRows = 10, maxCols = 10, lockSize, lockShading, mode = 'fraction' }: WidgetProps<AreaValue, P>) {
  const S = 260, { rows, cols, shadedRows, shadedCols } = value;
  const cw = S / cols, rh = S / rows;
  const overlap = shadedRows * shadedCols;
  return (
    <div className="widget">
      <svg viewBox={`-4 -4 ${S + 8} ${S + 8}`} style={{ maxWidth: 280, margin: '0 auto' }} aria-label={`grid ${rows} by ${cols}`}>
        {Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => {
          const inC = c < shadedCols, inR = r >= rows - shadedRows;
          const fill = inC && inR ? 'var(--ink)' : inC ? 'var(--signal-soft)' : inR ? 'var(--cobalt-soft)' : 'var(--card)';
          return <rect key={`${r}-${c}`} x={c * cw} y={r * rh} width={cw} height={rh} fill={fill} stroke="var(--line)" strokeWidth={1.5} />;
        }))}
        {shadedCols > 0 && <rect x={0} y={0} width={shadedCols * cw} height={S} fill="none" stroke="var(--signal)" strokeWidth={4} />}
        {shadedRows > 0 && <rect x={0} y={S - shadedRows * rh} width={S} height={shadedRows * rh} fill="none" stroke="var(--cobalt)" strokeWidth={4} />}
        <rect x={0} y={0} width={S} height={S} fill="none" stroke="var(--ink)" strokeWidth={3} rx={4} />
      </svg>
      <div className="widget-readout" aria-live="polite">
        {mode === 'fraction'
          ? <>{shadedCols}/{cols} × {shadedRows}/{rows} = {overlap}/{rows * cols}</>
          : <>{shadedCols} × {shadedRows} = {overlap}</>}
      </div>
      {!readOnly && (
        <div className="widget-controls">
          {!lockSize && <Stepper label="columns" value={cols} min={1} max={maxCols} onChange={(c) => onChange({ ...value, cols: c, shadedCols: Math.min(shadedCols, c) })} />}
          {!lockSize && <Stepper label="rows" value={rows} min={1} max={maxRows} onChange={(r) => onChange({ ...value, rows: r, shadedRows: Math.min(shadedRows, r) })} />}
          {!lockShading && <Stepper label="red columns" value={shadedCols} min={0} max={cols} format={(v) => `${v} red`} onChange={(c) => onChange({ ...value, shadedCols: c })} />}
          {!lockShading && <Stepper label="blue rows" value={shadedRows} min={0} max={rows} format={(v) => `${v} blue`} onChange={(r) => onChange({ ...value, shadedRows: r })} />}
        </div>
      )}
    </div>
  );
}
