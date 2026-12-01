import { schedule, addDays, isDue } from './scheduler';

test('interval ladder', () => {
  const a = schedule(undefined, 'c', true, '2026-12-01');
  expect(a).toEqual({ conceptId: 'c', intervalDays: 1, due: '2026-12-02', lapses: 0 });
  const b = schedule(a, 'c', true, '2026-12-02');
  expect(b.intervalDays).toBe(3);
  const c = schedule(b, 'c', true, '2026-12-05');
  expect(c.intervalDays).toBe(7);
  const d = schedule(c, 'c', false, '2026-12-12');
  expect(d).toEqual({ conceptId: 'c', intervalDays: 1, due: '2026-12-13', lapses: 1 });
  let e = c; for (let i = 0; i < 10; i++) e = schedule(e, 'c', true, '2026-12-01');
  expect(e.intervalDays).toBe(80);
});
test('first answer wrong schedules tomorrow', () => {
  expect(schedule(undefined, 'c', false, '2026-12-31')).toEqual({ conceptId: 'c', intervalDays: 1, due: '2027-01-01', lapses: 1 });
});
test('dates', () => {
  expect(addDays('2026-02-28', 1)).toBe('2026-03-01');
  expect(isDue({ conceptId: 'c', intervalDays: 1, due: '2026-12-02', lapses: 0 }, '2026-12-02')).toBe(true);
  expect(isDue({ conceptId: 'c', intervalDays: 1, due: '2026-12-03', lapses: 0 }, '2026-12-02')).toBe(false);
});
