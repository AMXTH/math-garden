import type { Track } from '../../content/types';

/** Radial "garden" chart: one sector per track, filled outward by score. Optional ghost = an earlier snapshot. */
export function GrowthChart({ tracks, scores, ghost, size = 320, onPick, picked }: {
  tracks: Track[]; scores: number[]; ghost?: number[]; size?: number; onPick?: (i: number) => void; picked?: number | null;
}) {
  const C = size / 2, R0 = size * 0.08, R1 = size * 0.47, n = tracks.length, gap = 0.035;
  const arc = (i: number, r: number) => {
    const a0 = (i / n) * Math.PI * 2 + gap, a1 = ((i + 1) / n) * Math.PI * 2 - gap;
    const p = (a: number, rr: number) => `${C + rr * Math.sin(a)},${C - rr * Math.cos(a)}`;
    return `M${p(a0, R0)} L${p(a0, r)} A${r},${r} 0 0 1 ${p(a1, r)} L${p(a1, R0)} A${R0},${R0} 0 0 0 ${p(a0, R0)} Z`;
  };
  const rad = (v: number) => R0 + (R1 - R0) * Math.max(0.02, Math.min(1, v));
  return (
    <svg viewBox={`0 0 ${size} ${size}`} style={{ width: '100%', maxWidth: size, display: 'block', margin: '0 auto' }} role="img" aria-label="Growth chart by track">
      {[0.25, 0.5, 0.75, 1].map((f) => <circle key={f} cx={C} cy={C} r={R0 + (R1 - R0) * f} fill="none" stroke="var(--line)" strokeWidth={1} strokeDasharray={f === 1 ? undefined : '3 5'} />)}
      {tracks.map((t, i) => (
        <g key={t.id} onClick={() => onPick?.(i)} style={{ cursor: onPick ? 'pointer' : undefined }} opacity={picked == null || picked === i ? 1 : 0.35}>
          <path d={arc(i, R1)} fill="var(--paper-2)" />
          <path d={arc(i, rad(scores[i]))} fill={t.color} style={{ transition: 'd .6s ease' }} />
          {ghost && <path d={arc(i, rad(ghost[i]))} fill="none" stroke="var(--ink)" strokeWidth={2} strokeDasharray="4 3" />}
        </g>
      ))}
      <circle cx={C} cy={C} r={R0 - 4} fill="var(--ink)" />
    </svg>
  );
}
