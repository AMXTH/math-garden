export type Frac = { n: number; d: number };

export function gcd(a: number, b: number): number {
  a = Math.abs(a); b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a || 1;
}
export function lcm(a: number, b: number): number { return Math.abs(a * b) / gcd(a, b); }

/** Builds a fraction, normalizing the sign onto the numerator. Not simplified. */
export function frac(n: number, d: number): Frac {
  if (d === 0) throw new Error('Denominator cannot be zero');
  if (!Number.isInteger(n) || !Number.isInteger(d)) throw new Error('Fraction parts must be integers');
  return d < 0 ? { n: -n, d: -d } : { n, d };
}
export function simplify(f: Frac): Frac { const g = gcd(f.n, f.d); return frac(f.n / g, f.d / g); }
export const add = (a: Frac, b: Frac) => simplify(frac(a.n * b.d + b.n * a.d, a.d * b.d));
export const sub = (a: Frac, b: Frac) => simplify(frac(a.n * b.d - b.n * a.d, a.d * b.d));
export const mul = (a: Frac, b: Frac) => simplify(frac(a.n * b.n, a.d * b.d));
export const div = (a: Frac, b: Frac) => simplify(frac(a.n * b.d, a.d * b.n));
export function compare(a: Frac, b: Frac): -1 | 0 | 1 { const x = a.n * b.d - b.n * a.d; return x > 0 ? 1 : x < 0 ? -1 : 0; }
export const equals = (a: Frac, b: Frac) => compare(a, b) === 0;
export const sameForm = (a: Frac, b: Frac) => a.n === b.n && a.d === b.d;
export const toNumber = (f: Frac) => f.n / f.d;
export const fracToString = (f: Frac) => (f.d === 1 ? `${f.n}` : `${f.n}/${f.d}`);

const VULGAR: Record<string, [number, number]> = {
  '½': [1, 2], '⅓': [1, 3], '⅔': [2, 3], '¼': [1, 4], '¾': [3, 4], '⅕': [1, 5], '⅖': [2, 5], '⅗': [3, 5],
  '⅘': [4, 5], '⅙': [1, 6], '⅚': [5, 6], '⅛': [1, 8], '⅜': [3, 8], '⅝': [5, 8], '⅞': [7, 8], '⅐': [1, 7], '⅑': [1, 9], '⅒': [1, 10],
};

/** Parses learner input like "3/4", " 6 / 8 ", "0.75", "¾", "1 1/2", "-2/3". Keeps the written form (6/8 stays 6/8). */
export function parseFraction(raw: string): Frac | null {
  const s = raw.trim().replace(/⁄|∕/g, '/').replace(/−/g, '-');
  if (!s) return null;
  if (VULGAR[s]) return frac(...VULGAR[s]);
  let m = s.match(/^(-?\d+)\s*\/\s*(-?\d+)$/);
  if (m) { const d = parseInt(m[2], 10); return d === 0 ? null : frac(parseInt(m[1], 10), d); }
  m = s.match(/^(-?)(\d+)\s+(\d+)\s*\/\s*(\d+)$/);
  if (m) {
    const d = parseInt(m[4], 10); if (d === 0) return null;
    const v = parseInt(m[2], 10) * d + parseInt(m[3], 10);
    return frac(m[1] ? -v : v, d);
  }
  m = s.match(/^(-?)(\d+)\s*([½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞])$/);
  if (m) { const [n, d] = VULGAR[m[3]]; const v = parseInt(m[2], 10) * d + n; return frac(m[1] ? -v : v, d); }
  m = s.match(/^(-?)(\d*)\.(\d+)$|^(-?\d+)$/);
  if (m) {
    if (m[4] !== undefined) return frac(parseInt(m[4], 10), 1);
    const dec = m[3]; const d = 10 ** dec.length;
    const v = parseInt(m[2] || '0', 10) * d + parseInt(dec, 10);
    return simplify(frac(m[1] ? -v : v, d));
  }
  return null;
}
