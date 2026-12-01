import { PlacementSession, type PlacementItem } from './engine';
import { PLACEMENT_ITEMS } from './items';
import { WARMUP_ATTEMPT } from '../seed/warmup-2026-12-01';

function run(answer: (it: PlacementItem) => boolean, max = 22) {
  const s = new PlacementSession(PLACEMENT_ITEMS, max);
  const seen = new Set<string>();
  let n = 0, it: PlacementItem | null;
  while ((it = s.next())) {
    expect(seen.has(it.id), `repeat ${it.id}`).toBe(false);
    seen.add(it.id);
    s.answer(it.id, answer(it));
    n++;
  }
  return { result: s.result('2026-12-01'), n };
}

test('always-correct learner masters every course in the bank within 22 items', () => {
  const { result, n } = run(() => true);
  expect(n).toBeLessThanOrEqual(22);
  for (const it of PLACEMENT_ITEMS) expect(result.results[it.courseId], it.courseId).toBe(1);
});
test('always-wrong learner ends at zero', () => {
  const { result } = run(() => false);
  for (const v of Object.values(result.results)) expect(v).toBe(0);
});
test('frontier located inside a strand', () => {
  const { result } = run((it) => it.strand !== 'fractions' || it.level < 3);
  const fr = PLACEMENT_ITEMS.filter((i) => i.strand === 'fractions');
  for (const it of fr) {
    if (it.level < 3) expect(result.results[it.courseId]).toBeGreaterThan(0);
  }
  expect(result.results['fractions-3']).toBe(0);
  expect(result.frontier!.fractions).toBe(3);
});
test('maxItems is respected', () => {
  expect(run(() => true, 5).n).toBe(5);
});
test('item bank answers are self-consistent', async () => {
  const { checkAnswer } = await import('../content/check');
  for (const it of PLACEMENT_ITEMS) {
    const a = it.step.answer;
    if (a.kind === 'number') expect(checkAnswer(it.step, String(a.value)).correct, it.id).toBe(true);
    if (a.kind === 'fraction') expect(checkAnswer(it.step, `${a.value[0]}/${a.value[1]}`).correct, it.id).toBe(true);
    if (a.kind === 'choice') expect(it.step.options!.map((o) => o.id)).toContain(a.correct);
  }
});
test('seed warm-up attempt', () => {
  expect(WARMUP_ATTEMPT.id.startsWith('seed')).toBe(true);
  expect(WARMUP_ATTEMPT.results['number-1']).toBe(1);
  expect(WARMUP_ATTEMPT.results['fractions-2']).toBe(0);
  expect(WARMUP_ATTEMPT.results['algebra-1']).toBe(0);
});
