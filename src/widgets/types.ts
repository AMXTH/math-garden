export type WidgetProps<V, P = object> = P & { value: V; onChange: (v: V) => void; readOnly?: boolean };
/** A fraction model. `on` lists the lit piece indices; when absent, the first `shaded` pieces are lit. */
export type FracValue = { parts: number; shaded: number; on?: number[] };

export const litPieces = (v: FracValue): number[] => v.on ?? Array.from({ length: Math.min(v.shaded, v.parts) }, (_, i) => i);
/** Toggles one piece on or off. */
export function togglePiece(v: FracValue, i: number): FracValue {
  const lit = new Set(litPieces(v));
  if (lit.has(i)) lit.delete(i); else lit.add(i);
  const on = [...lit].sort((a, b) => a - b);
  return { parts: v.parts, shaded: on.length, on };
}
/** Changes the number of pieces, keeping lit pieces that still exist. */
export function resizePieces(v: FracValue, parts: number): FracValue {
  const on = litPieces(v).filter((i) => i < parts);
  return { parts, shaded: on.length, on };
}
