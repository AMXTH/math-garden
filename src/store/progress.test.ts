import { createProgressStore } from './progress';
import { createIdbAdapter, createMemoryAdapter, type StorageAdapter } from './db';

const flush = async (s: { getState: () => { flush: () => Promise<void> } }) => s.getState().flush();

test('resumes lesson at saved step', async () => {
  const dbName = 'mg-test-' + Math.random();
  const s1 = createProgressStore(createIdbAdapter(dbName));
  await s1.getState().hydrate();
  s1.getState().saveStep('f1-a', 4, { correct: true, attempts: 1, hintsUsed: 0 }, 'concept-x', '2026-12-01');
  await flush(s1);
  const s2 = createProgressStore(createIdbAdapter(dbName));
  await s2.getState().hydrate();
  expect(s2.getState().data.lessons['f1-a'].stepIndex).toBe(4);
  expect(s2.getState().data.reviews['concept-x'].due).toBe('2026-12-02');
});

test('falls back to memory store', async () => {
  const broken: StorageAdapter = { kind: 'idb', load: () => Promise.reject(new Error('blocked')), save: () => Promise.reject(new Error('blocked')) };
  const s = createProgressStore(broken);
  await s.getState().hydrate();
  expect(s.getState().persistence).toBe('memory');
  s.getState().learnTerm('numerator');
  expect(s.getState().data.dictionary).toContain('numerator');
  await flush(s);
});

test('completeLesson, activity, dueReviews', async () => {
  const s = createProgressStore(createMemoryAdapter());
  await s.getState().hydrate();
  s.getState().saveStep('l', 1, { correct: false, attempts: 2, hintsUsed: 1 }, 'k', '2026-12-01');
  s.getState().completeLesson('l', '2026-12-01');
  expect(s.getState().data.lessons.l.completed).toBe(true);
  expect(s.getState().data.activity['2026-12-01']).toBeGreaterThan(0);
  expect(s.getState().dueReviews('2026-12-01')).toHaveLength(0);
  expect(s.getState().dueReviews('2026-12-02').map((c) => c.conceptId)).toEqual(['k']);
});

test('export/import round trip; malformed import keeps state', async () => {
  const s = createProgressStore(createMemoryAdapter());
  await s.getState().hydrate();
  s.getState().learnTerm('denominator');
  const json = s.getState().exportJSON();
  const t = createProgressStore(createMemoryAdapter());
  await t.getState().hydrate();
  t.getState().importJSON(json);
  expect(t.getState().data).toEqual(s.getState().data);
  expect(() => t.getState().importJSON('{nope')).toThrow();
  expect(() => t.getState().importJSON('{"version":1}')).toThrow();
  expect(t.getState().data.dictionary).toContain('denominator');
});
