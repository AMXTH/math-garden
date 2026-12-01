import { createProgressStore, emptyData } from '../store/progress';
import { createMemoryAdapter } from '../store/db';
import { mergeProgress } from '../sync/merge';
import type { Note } from './types';

const base = (over: Partial<Note> = {}): Note => ({
  id: 'n1', createdAt: '2026-01-02T10:00:00Z', updatedAt: '2026-01-02T10:00:00Z',
  where: { route: '/lesson/x', label: 'Lesson x · step 2', lessonId: 'x', stepId: 's2' },
  category: 'content', personal: false, margin: false, text: 'hi', status: 'open', thread: [], ...over,
});

test('add, update, append, mark filed', async () => {
  const s = createProgressStore(createMemoryAdapter());
  await s.getState().hydrate();
  s.getState().addNote(base());
  s.getState().updateNote('n1', { text: 'changed', status: 'agreed', agreed: 'Do X' });
  s.getState().appendNoteMsg('n1', { id: 'm1', role: 'learner', text: 'q', at: '2026-12-02T10:01:00Z' });
  const n = s.getState().data.notes.n1;
  expect(n.text).toBe('changed');
  expect(n.agreed).toBe('Do X');
  expect(n.thread).toHaveLength(1);
  expect(n.updatedAt > '2026-01-02T10:00:00Z').toBe(true);
  s.getState().markFiled('n1', 42, n.updatedAt);
  expect(s.getState().data.notes.n1.issue).toBe(42);
  expect(s.getState().data.notes.n1.filedAt).toBe(n.updatedAt);
});

test('applyRemote adds builder replies once and closes done issues', async () => {
  const s = createProgressStore(createMemoryAdapter());
  await s.getState().hydrate();
  s.getState().addNote(base({ issue: 7 }));
  const upd = [{ issue: 7, state: 'closed' as const, builderComments: [{ id: 'c1', text: 'Done — added the proof.', at: '2026-12-03T09:00:00Z' }] }];
  s.getState().applyRemote(upd);
  s.getState().applyRemote(upd);
  const n = s.getState().data.notes.n1;
  expect(n.status).toBe('done');
  expect(n.thread.filter((m) => m.role === 'builder')).toHaveLength(1);
});

test('merges notes', () => {
  const a = emptyData(), b = emptyData();
  a.notes.n1 = base({ text: 'old', updatedAt: '2026-12-02T10:00:00Z', thread: [{ id: 'm1', role: 'learner', text: 'a', at: '2026-12-02T10:00:00Z' }] });
  b.notes.n1 = base({ text: 'new', updatedAt: '2026-12-02T11:00:00Z', issue: 9, thread: [{ id: 'm2', role: 'claude', text: 'b', at: '2026-12-02T10:30:00Z' }] });
  b.notes.n2 = base({ id: 'n2' });
  const m = mergeProgress(a, b);
  expect(m.notes.n1.text).toBe('new');
  expect(m.notes.n1.issue).toBe(9);
  expect(m.notes.n1.thread.map((x) => x.id)).toEqual(['m1', 'm2']);
  expect(Object.keys(m.notes).sort()).toEqual(['n1', 'n2']);
  expect(mergeProgress(m, m)).toEqual(m);
});

test('old backups without notes still import', async () => {
  const s = createProgressStore(createMemoryAdapter());
  await s.getState().hydrate();
  const old = { ...emptyData() } as Record<string, unknown>;
  delete old.notes;
  s.getState().importJSON(JSON.stringify(old));
  expect(s.getState().data.notes).toEqual({});
});

test('applyRemote with nothing new leaves notes untouched (no sync loop)', async () => {
  const s = createProgressStore(createMemoryAdapter());
  await s.getState().hydrate();
  s.getState().addNote(base({ issue: 7 }));
  const before = s.getState().data.notes;
  s.getState().applyRemote([{ issue: 7, state: 'open', builderComments: [] }]);
  expect(s.getState().data.notes).toBe(before);
});
