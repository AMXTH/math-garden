/** Digital root: repeatedly sum digits until one digit remains. 0 → 0, otherwise 1–9. */
export function digitalRoot(n: number | bigint): number {
  let v = typeof n === 'bigint' ? (n < 0n ? -n : n) : BigInt(Math.abs(Math.trunc(n)));
  if (v === 0n) return 0;
  const r = Number(v % 9n);
  return r === 0 ? 9 : r;
}
/** Sum of decimal digits (one pass). */
export function digitSum(n: number): number {
  return String(Math.abs(Math.trunc(n))).split('').reduce((s, c) => s + Number(c), 0);
}
/** Steps taken by the add-the-digits routine, e.g. 4738 → [4738, 22, 4]. */
export function digitSumChain(n: number): number[] {
  const out = [Math.abs(Math.trunc(n))];
  while (out[out.length - 1] >= 10) out.push(digitSum(out[out.length - 1]));
  return out;
}
/** size×size table where cell [i][j] = dr((i+1)(j+1)). */
export function drTable(size = 9): number[][] {
  return Array.from({ length: size }, (_, i) => Array.from({ length: size }, (_, j) => digitalRoot((i + 1) * (j + 1))));
}
export const drSequence = (seq: number[]) => seq.map((x) => digitalRoot(x));
/** Digital roots of the Fibonacci sequence 1, 1, 2, 3, 5, … (count terms). */
export function fibonacciDR(count: number): number[] {
  const out: number[] = [];
  let a = 1, b = 1;
  for (let i = 0; i < count; i++) {
    out.push(a === 0 ? 9 : a);
    [a, b] = [b, (a + b) % 9];
  }
  return out;
}
/** One step of Kaprekar's routine: largest digit arrangement minus smallest (keeping leading zeros). */
export function kaprekarStep(n: number, digits: 3 | 4): number {
  const ds = String(n).padStart(digits, '0').split('').sort();
  return Number([...ds].reverse().join('')) - Number(ds.join(''));
}
