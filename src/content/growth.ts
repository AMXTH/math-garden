import type { PlacementAttempt, Track } from './types';
import type { ProgressData } from '../store/progress';
import { courseMastery } from './progressMath';

/** Track score 0..1 from a placement attempt alone. */
export function attemptTrackScore(track: Track, a: PlacementAttempt): number {
  if (!track.courses.length) return 0;
  return track.courses.reduce((s, c) => s + (a.results[c.id] ?? 0), 0) / track.courses.length;
}

/** Track score 0..1 right now: per course, the better of lesson completion and the latest placement. */
export function currentTrackScore(track: Track, data: ProgressData): number {
  if (!track.courses.length) return 0;
  const latest = latestAttempt(data);
  return track.courses.reduce((s, c) => s + Math.max(courseMastery(c, data), latest?.results[c.id] ?? 0), 0) / track.courses.length;
}

export const latestAttempt = (data: ProgressData) => [...data.placements].sort((a, b) => a.date.localeCompare(b.date)).at(-1);
