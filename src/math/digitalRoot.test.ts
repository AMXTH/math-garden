import { digitalRoot, drTable, drSequence, fibonacciDR, kaprekarStep } from './digitalRoot';

test('digital root basics', () => {
  expect(digitalRoot(4738)).toBe(4);
  expect(digitalRoot(4747)).toBe(4);
  expect(digitalRoot(0)).toBe(0);
  expect(digitalRoot(9)).toBe(9);
  expect(digitalRoot(18)).toBe(9);
  expect(digitalRoot(123456789123456789n)).toBe(9);
  expect(drSequence([10, 11, 12])).toEqual([1, 2, 3]);
});
test('dr table and mirror symmetry', () => {
  const t = drTable();
  expect(t).toHaveLength(9);
  expect(t[2]).toEqual([3, 6, 9, 3, 6, 9, 3, 6, 9]);
  expect(t[8]).toEqual([9, 9, 9, 9, 9, 9, 9, 9, 9]);
  for (let i = 0; i < 8; i++) for (let j = 0; j < 9; j++) {
    expect(digitalRoot(t[i][j] + t[7 - i][j])).toBe(9);
  }
  for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) expect(t[i][j]).toBe(t[j][i]);
});
test('fibonacci digital roots repeat every 24', () => {
  const f = fibonacciDR(48);
  expect(f.slice(24)).toEqual(f.slice(0, 24));
  expect(f.slice(0, 6)).toEqual([1, 1, 2, 3, 5, 8]);
});
test('kaprekar', () => {
  expect(kaprekarStep(3524, 4)).toBe(3087);
  let n = 3524, steps = 0;
  while (n !== 6174 && steps < 7) { n = kaprekarStep(n, 4); steps++; }
  expect(n).toBe(6174);
  expect(kaprekarStep(6174, 4)).toBe(6174);
  expect(kaprekarStep(495, 3)).toBe(495);
});
