import { useSyncExternalStore } from 'react';
import type { NoteWhere } from './types';

/** The spot a new note will be pinned to. Screens and the lesson player keep it current. */
type Loc = { where: NoteWhere; stepJson?: string };
let current: Loc = { where: { route: '/', label: 'Today' } };
const subs = new Set<() => void>();

export function setNoteLocation(where: NoteWhere, stepJson?: string) {
  if (current.where.route === where.route && current.where.label === where.label && current.where.stepId === where.stepId) return;
  current = { where, stepJson };
  subs.forEach((f) => f());
}
export const getNoteLocation = () => current;
export const useNoteLocation = () => useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, getNoteLocation, getNoteLocation);

const ROUTE_LABELS: [RegExp, string][] = [
  [/^\/$/, 'Today'], [/^\/map/, 'Map'], [/^\/growth/, 'Growth'], [/^\/more/, 'More'], [/^\/placement/, 'Placement check'],
  [/^\/session/, 'Session'], [/^\/dictionary/, 'Dictionary'], [/^\/puzzles/, 'Puzzle corner'], [/^\/settings/, 'Settings'], [/^\/notes/, 'Notes'],
];
export const labelForRoute = (path: string) => ROUTE_LABELS.find(([re]) => re.test(path))?.[1] ?? path;

/* Developer-tool preferences (per device). */
type Prefs = { showPencil: boolean; showMargin: boolean };
const KEY = 'mg-dev-prefs';
function readPrefs(): Prefs {
  try { return { showPencil: true, showMargin: false, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }; } catch { return { showPencil: true, showMargin: false }; }
}
let prefs = readPrefs();
const prefSubs = new Set<() => void>();
export function setPref<K extends keyof Prefs>(k: K, v: Prefs[K]) {
  prefs = { ...prefs, [k]: v };
  try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch { /* per-device convenience only */ }
  prefSubs.forEach((f) => f());
}
export const usePrefs = () => useSyncExternalStore((f) => { prefSubs.add(f); return () => prefSubs.delete(f); }, () => prefs, () => prefs);
