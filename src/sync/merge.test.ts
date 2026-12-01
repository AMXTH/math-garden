import { mergeProgress } from './merge';
import { emptyData } from '../store/progress';

test('merges two devices without losing progress', () => {
  const a = emptyData(), b = emptyData();
  a.lessons.x = { stepIndex: 5, completed: false, correct: 2, total: 3 };
  b.lessons.x = { stepIndex: 2, completed: false, correct: 1, total: 1 };
  b.lessons.y = { stepIndex: 0, completed: true, completedAt: '2026-12-02', correct: 4, total: 4 };
  a.lessons.y = { stepIndex: 3, completed: false, correct: 1, total: 1 };
  a.dictionary = ['t1']; b.dictionary = ['t2', 't1'];
  a.reviews.c = { conceptId: 'c', intervalDays: 3, due: '2026-12-05', lapses: 0 };
  b.reviews.c = { conceptId: 'c', intervalDays: 7, due: '2026-12-09', lapses: 0 };
  a.placements = [{ id: 'p1', date: '2026-12-01', results: {}, answers: [] }];
  b.placements = [{ id: 'p2', date: '2026-12-03', results: {}, answers: [] }, { id: 'p1', date: '2026-12-01', results: {}, answers: [] }];
  a.activity = { '2026-12-01': 5 }; b.activity = { '2026-12-01': 8, '2026-12-02': 1 };
  a.mastery = { m: 0.5 }; b.mastery = { m: 0.75 };
  a.puzzles = { p: true };
  const m = mergeProgress(a, b);
  expect(m.lessons.x.stepIndex).toBe(5);
  expect(m.lessons.y.completed).toBe(true);
  expect([...m.dictionary].sort()).toEqual(['t1', 't2']);
  expect(m.reviews.c.due).toBe('2026-12-09');
  expect(m.placements.map((p) => p.id).sort()).toEqual(['p1', 'p2']);
  expect(m.activity).toEqual({ '2026-12-01': 8, '2026-12-02': 1 });
  expect(m.mastery.m).toBe(0.75);
  expect(m.puzzles.p).toBe(true);
  expect(mergeProgress(m, m)).toEqual(m);
});
