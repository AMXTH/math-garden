import type { ReactNode } from 'react';

/** Registry of hand-drawn SVG illustrations (filled in by the illustration task). */
export const ART: Record<string, () => ReactNode> = {};
export const hasArt = (id: string) => id in ART;
export function Art({ id, className }: { id?: string; className?: string }) {
  if (!id || !ART[id]) return null;
  return <div className={`art ${className ?? ''}`.trim()} aria-hidden="true">{ART[id]()}</div>;
}
