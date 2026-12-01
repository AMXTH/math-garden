import { createStore, useStore } from 'zustand';
import type { PlacementAttempt } from '../content/types';
import { isDue, schedule, type ReviewCard } from '../review/scheduler';
import { createIdbAdapter, createMemoryAdapter, type StorageAdapter } from './db';
import type { Note, NoteMsg } from '../notes/types';

export type StepResult = { correct: boolean; attempts: number; hintsUsed: number };
export type LessonProgress = { stepIndex: number; completed: boolean; completedAt?: string; correct: number; total: number };
export type ProgressData = {
  version: 1;
  lessons: Record<string, LessonProgress>;
  mastery: Record<string, number>;
  reviews: Record<string, ReviewCard>;
  placements: PlacementAttempt[];
  dictionary: string[];
  /** Steps completed per local date (YYYY-MM-DD). */
  activity: Record<string, number>;
  puzzles: Record<string, boolean>;
  lastLessonId?: string;
  /** Developer notes (feedback for future builds), keyed by id. */
  notes: Record<string, Note>;
  /** True once personal seed data has been loaded into this install. */
  seeded?: boolean;
};

export const emptyData = (): ProgressData => ({ version: 1, lessons: {}, mastery: {}, reviews: {}, placements: [], dictionary: [], activity: {}, puzzles: {}, notes: {} });

function validate(x: unknown): ProgressData {
  const d = x as ProgressData;
  if (!d || typeof d !== 'object' || d.version !== 1) throw new Error('Not a Math Garden backup');
  for (const k of ['lessons', 'mastery', 'reviews', 'activity'] as const) if (typeof d[k] !== 'object' || d[k] === null) throw new Error(`Backup is missing ${k}`);
  if (!Array.isArray(d.placements) || !Array.isArray(d.dictionary)) throw new Error('Backup is malformed');
  return { ...emptyData(), ...d };
}

export type ProgressState = {
  data: ProgressData;
  hydrated: boolean;
  persistence: 'idb' | 'memory';
  hydrate: () => Promise<void>;
  flush: () => Promise<void>;
  saveStep: (lessonId: string, nextIndex: number, result: StepResult, conceptId: string | undefined, today: string, isQuestion?: boolean) => void;
  completeLesson: (lessonId: string, today: string) => void;
  recordReview: (conceptId: string, correct: boolean, today: string) => void;
  setMastery: (courseId: string, value: number) => void;
  addPlacement: (a: PlacementAttempt) => void;
  learnTerm: (termId: string) => void;
  solvePuzzle: (id: string, today?: string) => void;
  dueReviews: (today: string) => ReviewCard[];
  exportJSON: () => string;
  importJSON: (json: string) => void;
  replaceData: (d: ProgressData) => void;
  reset: () => void;
  applySeed: (attempts: PlacementAttempt[]) => void;
  addNote: (n: Note) => void;
  updateNote: (id: string, patch: Partial<Note>) => void;
  appendNoteMsg: (id: string, m: NoteMsg) => void;
  markFiled: (id: string, issue: number, filedAt: string) => void;
  applyRemote: (updates: RemoteIssueUpdate[]) => void;
};

export type RemoteIssueUpdate = { issue: number; state: 'open' | 'closed'; builderComments: { id: string; text: string; at: string }[] };
const nowIso = () => new Date().toISOString();

export function createProgressStore(adapter: StorageAdapter) {
  let timer: ReturnType<typeof setTimeout> | null = null;
  let active = adapter;
  const store = createStore<ProgressState>()((set, get) => {
    const persist = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => { timer = null; void get().flush(); }, 300);
    };
    const update = (fn: (d: ProgressData) => ProgressData) => { const prev = get().data; const next = fn(prev); if (next === prev) return; set({ data: next }); persist(); };
    const bump = (d: ProgressData, today: string, n = 1) => ({ ...d.activity, [today]: (d.activity[today] ?? 0) + n });
    return {
      data: emptyData(),
      hydrated: false,
      persistence: adapter.kind,
      hydrate: async () => {
        try {
          const raw = await active.load();
          set({ data: raw ? validate(raw) : emptyData(), hydrated: true, persistence: active.kind });
        } catch {
          active = createMemoryAdapter();
          set({ hydrated: true, persistence: 'memory' });
        }
      },
      flush: async () => {
        if (timer) { clearTimeout(timer); timer = null; }
        try { await active.save(get().data); }
        catch { active = createMemoryAdapter(); set({ persistence: 'memory' }); await active.save(get().data); }
      },
      saveStep: (lessonId, nextIndex, result, conceptId, today, isQuestion = conceptId !== undefined) => update((d) => {
        const prev = d.lessons[lessonId] ?? { stepIndex: 0, completed: false, correct: 0, total: 0 };
        const lp: LessonProgress = {
          ...prev,
          stepIndex: Math.max(prev.completed ? 0 : prev.stepIndex, nextIndex),
          correct: prev.correct + (isQuestion && result.correct && result.attempts <= 1 ? 1 : 0),
          total: prev.total + (isQuestion ? 1 : 0),
        };
        const reviews = conceptId ? { ...d.reviews, [conceptId]: schedule(d.reviews[conceptId], conceptId, result.correct && result.attempts <= 1, today) } : d.reviews;
        return { ...d, lessons: { ...d.lessons, [lessonId]: lp }, reviews, activity: bump(d, today), lastLessonId: lessonId };
      }),
      completeLesson: (lessonId, today) => update((d) => ({
        ...d,
        lessons: { ...d.lessons, [lessonId]: { ...(d.lessons[lessonId] ?? { correct: 0, total: 0 }), stepIndex: 0, completed: true, completedAt: today } },
        activity: bump(d, today),
      })),
      recordReview: (conceptId, correct, today) => update((d) => ({
        ...d, reviews: { ...d.reviews, [conceptId]: schedule(d.reviews[conceptId], conceptId, correct, today) }, activity: bump(d, today),
      })),
      setMastery: (courseId, value) => update((d) => ({ ...d, mastery: { ...d.mastery, [courseId]: Math.max(0, Math.min(1, value)) } })),
      addPlacement: (a) => update((d) => ({ ...d, placements: [...d.placements.filter((p) => p.id !== a.id), a] })),
      learnTerm: (termId) => update((d) => (d.dictionary.includes(termId) ? d : { ...d, dictionary: [...d.dictionary, termId] })),
      solvePuzzle: (id, today) => update((d) => ({ ...d, puzzles: { ...d.puzzles, [id]: true }, activity: today ? bump(d, today) : d.activity })),
      dueReviews: (today) => Object.values(get().data.reviews).filter((c) => isDue(c, today)).sort((a, b) => a.due.localeCompare(b.due)),
      exportJSON: () => JSON.stringify({ ...get().data, exportedAt: new Date().toISOString() }, null, 2),
      importJSON: (json) => {
        const parsed = JSON.parse(json);
        const d = validate(parsed);
        delete (d as { exportedAt?: string }).exportedAt;
        update(() => d);
      },
      replaceData: (d) => update(() => d),
      reset: () => update(() => ({ ...emptyData(), seeded: true })),
      addNote: (n) => update((d) => ({ ...d, notes: { ...d.notes, [n.id]: n } })),
      updateNote: (id, patch) => update((d) => (d.notes[id] ? { ...d, notes: { ...d.notes, [id]: { ...d.notes[id], ...patch, updatedAt: nowIso() } } } : d)),
      appendNoteMsg: (id, m) => update((d) => (d.notes[id] ? { ...d, notes: { ...d.notes, [id]: { ...d.notes[id], thread: [...d.notes[id].thread, m], updatedAt: nowIso() } } } : d)),
      markFiled: (id, issue, filedAt) => update((d) => (d.notes[id] ? { ...d, notes: { ...d.notes, [id]: { ...d.notes[id], issue, filedAt } } } : d)),
      applyRemote: (updates) => update((d) => {
        let changed = false;
        const notes = { ...d.notes };
        for (const u of updates) {
          const entry = Object.values(notes).find((n) => n.issue === u.issue);
          if (!entry) continue;
          const have = new Set(entry.thread.map((m) => m.id));
          const added = u.builderComments.filter((c) => !have.has(`gh-${c.id}`)).map((c) => ({ id: `gh-${c.id}`, role: 'builder' as const, text: c.text, at: c.at }));
          const status = u.state === 'closed' ? 'done' as const : entry.status;
          if (!added.length && status === entry.status) continue;
          notes[entry.id] = { ...entry, status, thread: [...entry.thread, ...added] };
          changed = true;
        }
        return changed ? { ...d, notes } : d;
      }),
      applySeed: (attempts) => { if (get().data.seeded) return; update((d) => ({ ...d, seeded: true, placements: [...attempts.filter((a) => !d.placements.some((p) => p.id === a.id)), ...d.placements] })); },
    };
  });
  return store;
}

const hasIDB = typeof indexedDB !== 'undefined';
export const progressStore = createProgressStore(hasIDB ? createIdbAdapter() : createMemoryAdapter());
export function useProgress<T>(selector: (s: ProgressState) => T): T { return useStore(progressStore, selector); }
