import { frac, add, sub, mul, div, compare, equals, sameForm, simplify, parseFraction, toNumber } from './fraction';

test('arithmetic', () => {
  expect(equals(add(frac(1, 2), frac(1, 3)), frac(5, 6))).toBe(true);
  expect(sameForm(add(frac(1, 2), frac(1, 3)), frac(5, 6))).toBe(true);
  expect(equals(sub(frac(3, 4), frac(1, 4)), frac(1, 2))).toBe(true);
  expect(equals(mul(frac(2, 3), frac(3, 4)), frac(1, 2))).toBe(true);
  expect(equals(div(frac(1, 2), frac(1, 4)), frac(2, 1))).toBe(true);
  expect(toNumber(frac(3, 4))).toBe(0.75);
});
test('compare and simplify', () => {
  expect(compare(frac(3, 4), frac(2, 3))).toBe(1);
  expect(compare(frac(2, 4), frac(1, 2))).toBe(0);
  expect(compare(frac(1, 3), frac(1, 2))).toBe(-1);
  expect(sameForm(simplify(frac(6, 8)), frac(3, 4))).toBe(true);
  expect(sameForm(frac(1, -2), frac(-1, 2))).toBe(true);
  expect(() => frac(1, 0)).toThrow();
});
test('parseFraction accepts many forms', () => {
  expect(sameForm(parseFraction('¾')!, frac(3, 4))).toBe(true);
  expect(equals(parseFraction(' 6 / 8 ')!, frac(3, 4))).toBe(true);
  expect(sameForm(parseFraction('6/8')!, frac(6, 8))).toBe(true);
  expect(equals(parseFraction('0.75')!, frac(3, 4))).toBe(true);
  expect(equals(parseFraction('1 1/2')!, frac(3, 2))).toBe(true);
  expect(equals(parseFraction('5')!, frac(5, 1))).toBe(true);
  expect(equals(parseFraction('-2/3')!, frac(-2, 3))).toBe(true);
  expect(parseFraction('1/0')).toBeNull();
  expect(parseFraction('abc')).toBeNull();
  expect(parseFraction('')).toBeNull();
  expect(parseFraction('1/2/3')).toBeNull();
});
