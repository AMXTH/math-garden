import { kStep, kaprekarOrbit, attractorsAt, pad } from './kaprekar';
import { ATLAS } from '../content/kaprekarAtlas';
import { digitalRoot } from './digitalRoot';

test('3-digit orbit settles on 495', () => {
  const o = kaprekarOrbit(352, 3);
  expect(o.path).toEqual([352, 297, 693, 594, 495]);
  expect(o.cycle).toEqual([495]);
});
test('2-digit orbit is the five-step loop', () => {
  expect(kaprekarOrbit(54, 2).cycle.map((n) => pad(n, 2))).toEqual(['09', '81', '63', '27', '45']);
});
test('repdigits collapse to zero instead of looping forever', () => {
  expect(kaprekarOrbit(777, 3)).toEqual({ path: [777, 0], cycleStart: 1, cycle: [0] });
});
test('the center nine: every 3-digit result is (k−1) 9 (10−k)', () => {
  for (let k = 1; k <= 9; k++) {
    const s = pad(99 * k, 3);
    expect(s[1]).toBe('9');
    expect(Number(s[0]) + Number(s[2])).toBe(9);
  }
  expect(kStep(532, 3)).toBe(99 * (5 - 2));
});
test('4-digit formula 999(a−d) + 90(b−c)', () => {
  expect(kStep(6174, 4)).toBe(999 * (7 - 1) + 90 * (6 - 4));
});
test('stored atlas matches a fresh computation for widths 2–8', () => {
  for (const row of ATLAS.filter((r) => r.width <= 8)) {
    const fresh = attractorsAt(row.width);
    expect(fresh.fixed, `width ${row.width}`).toEqual(row.fixed);
    expect(fresh.cycles.map((c) => [...c].sort()).sort(), `width ${row.width}`).toEqual(row.cycles.map((c) => [...c].sort()).sort());
  }
});
test('atlas counts match the handoff table', () => {
  const summary = ATLAS.map((r) => [r.width, r.fixed.length, r.cycles.length]);
  expect(summary).toEqual([[2, 0, 1], [3, 1, 0], [4, 1, 0], [5, 0, 3], [6, 2, 1], [7, 0, 1], [8, 2, 2], [9, 2, 1], [10, 3, 5], [11, 1, 2], [12, 5, 11], [13, 1, 4], [14, 6, 21], [15, 2, 6]]);
  expect(ATLAS.find((r) => r.width === 9)!.cycles[0]).toHaveLength(14);
});
test('every attractor at every width has digital root 9', () => {
  for (const r of ATLAS) for (const v of [...r.fixed, ...r.cycles.flat()]) expect(digitalRoot(Number(v)), v).toBe(9);
});
