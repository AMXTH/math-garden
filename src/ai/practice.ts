/**
 * Parameterized practice: every problem is generated and answered by code. An AI may only re-word the
 * prompt into a story, and that wording is accepted only if it uses exactly the same numbers.
 */
import type { QuestionStep } from '../content/types';
import { frac, add, sub, mul, div, simplify, type Frac } from '../math/fraction';
import { digitalRoot } from '../math/digitalRoot';

export type Problem = { templateId: string; numbers: number[]; step: QuestionStep };
type Gen = (r: () => number) => { numbers: number[]; prompt: string; answer: QuestionStep['answer']; input: QuestionStep['input']; explanation: string; hint: string };
export type Template = { id: string; title: string; concepts: string[]; gen: Gen };

/** Small deterministic PRNG so a seed always gives the same problem. */
export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const int = (r: () => number, lo: number, hi: number) => lo + Math.floor(r() * (hi - lo + 1));
const pick = <T,>(r: () => number, xs: T[]) => xs[Math.floor(r() * xs.length)];
const tex = (f: Frac) => `\\frac{${f.n}}{${f.d}}`;
const fracAns = (f: Frac): QuestionStep['answer'] => { const s = simplify(f); return { kind: 'fraction', value: [s.n, s.d], allowEquivalent: true }; };

function twoFracs(r: () => number, sameDen: boolean) {
  const d1 = int(r, 2, 8), d2 = sameDen ? d1 : pick(r, [2, 3, 4, 5, 6, 8].filter((x) => x !== d1));
  return [frac(int(r, 1, d1 - 1 || 1), d1), frac(int(r, 1, Math.max(1, d2 - 1)), d2)] as const;
}

export const PRACTICE_TEMPLATES: Template[] = [
  { id: 'frac-add-like', title: 'Adding same-size pieces', concepts: ['frac-add-like'], gen: (r) => {
    const [a, b] = twoFracs(r, true);
    return { numbers: [a.n, a.d, b.n], prompt: `$${tex(a)} + ${tex(b)} = \\;?$`, input: 'fraction', answer: fracAns(add(a, b)), hint: 'Same pieces: add the tops.', explanation: `$${tex(a)} + ${tex(b)} = \\frac{${a.n + b.n}}{${a.d}}$` };
  } },
  { id: 'frac-add-unlike', title: 'Adding different pieces', concepts: ['frac-add-unlike', 'frac-common-denominator'], gen: (r) => {
    const [a, b] = twoFracs(r, false);
    const s = add(a, b);
    return { numbers: [a.n, a.d, b.n, b.d], prompt: `$${tex(a)} + ${tex(b)} = \\;?$`, input: 'fraction', answer: fracAns(s), hint: `Rename both with denominator ${a.d * b.d}.`, explanation: `$\\frac{${a.n * b.d}}{${a.d * b.d}} + \\frac{${b.n * a.d}}{${a.d * b.d}} = ${tex(s)}$` };
  } },
  { id: 'frac-sub', title: 'Subtracting fractions', concepts: ['frac-sub'], gen: (r) => {
    let [a, b] = twoFracs(r, false);
    if (a.n * b.d < b.n * a.d) [a, b] = [b, a];
    if (a.n * b.d === b.n * a.d) a = frac(a.n + a.d, a.d);
    const s = sub(a, b);
    return { numbers: [a.n, a.d, b.n, b.d], prompt: `$${tex(a)} - ${tex(b)} = \\;?$`, input: 'fraction', answer: fracAns(s), hint: `Rename both with denominator ${a.d * b.d}.`, explanation: `$${tex(a)} - ${tex(b)} = ${tex(s)}$` };
  } },
  { id: 'frac-mul', title: 'Multiplying fractions', concepts: ['frac-mul'], gen: (r) => {
    const [a, b] = twoFracs(r, false);
    const s = mul(a, b);
    return { numbers: [a.n, a.d, b.n, b.d], prompt: `$${tex(a)} \\times ${tex(b)} = \\;?$`, input: 'fraction', answer: fracAns(s), hint: 'Tops times tops, bottoms times bottoms.', explanation: `$\\frac{${a.n * b.n}}{${a.d * b.d}} = ${tex(s)}$` };
  } },
  { id: 'frac-div', title: 'Dividing fractions', concepts: ['frac-div'], gen: (r) => {
    const [a, b] = twoFracs(r, false);
    const s = div(a, b);
    return { numbers: [a.n, a.d, b.n, b.d], prompt: `$${tex(a)} \\div ${tex(b)} = \\;?$`, input: 'fraction', answer: fracAns(s), hint: `Multiply by the reciprocal, $\\frac{${b.d}}{${b.n}}$.`, explanation: `$${tex(a)} \\times \\frac{${b.d}}{${b.n}} = ${tex(s)}$` };
  } },
  { id: 'frac-equivalent', title: 'Equivalent fractions', concepts: ['frac-equivalent', 'frac-simplify'], gen: (r) => {
    const d = int(r, 2, 9), n = int(r, 1, d - 1), k = int(r, 2, 6);
    return { numbers: [n, d, d * k], prompt: `$\\frac{${n}}{${d}} = \\frac{?}{${d * k}}$`, input: 'number', answer: { kind: 'number', value: n * k }, hint: `${d} was multiplied by ${k}.`, explanation: `$\\frac{${n} \\times ${k}}{${d} \\times ${k}} = \\frac{${n * k}}{${d * k}}$` };
  } },
  { id: 'pct-of', title: 'Percent of a number', concepts: ['pct-of', 'pct-convert'], gen: (r) => {
    const p = pick(r, [5, 10, 15, 20, 25, 30, 40, 50, 75]), n = int(r, 1, 12) * 20;
    return { numbers: [p, n], prompt: `What is ${p}% of ${n}?`, input: 'number', answer: { kind: 'number', value: (p * n) / 100 }, hint: `10% of ${n} is ${n / 10}.`, explanation: `$${p / 100} \\times ${n} = ${(p * n) / 100}$` };
  } },
  { id: 'solve-one-step', title: 'One-step equations', concepts: ['solve-one-step'], gen: (r) => {
    const x = int(r, 1, 20), a = int(r, 1, 20);
    return { numbers: [a, x + a], prompt: `Solve for $x$: $x + ${a} = ${x + a}$`, input: 'number', answer: { kind: 'number', value: x }, hint: `Subtract ${a} from both sides.`, explanation: `$x = ${x + a} - ${a} = ${x}$` };
  } },
  { id: 'solve-two-step', title: 'Two-step equations', concepts: ['solve-two-step', 'solve-both-sides', 'model-equation'], gen: (r) => {
    const x = int(r, 2, 12), a = int(r, 2, 9), b = int(r, 1, 20);
    return { numbers: [a, b, a * x + b], prompt: `Solve for $x$: $${a}x + ${b} = ${a * x + b}$`, input: 'number', answer: { kind: 'number', value: x }, hint: `Subtract ${b}, then divide by ${a}.`, explanation: `$${a}x = ${a * x}$, so $x = ${x}$` };
  } },
  { id: 'order-ops', title: 'Order of operations', concepts: ['order-ops'], gen: (r) => {
    const a = int(r, 1, 20), b = int(r, 2, 9), c = int(r, 2, 9);
    return { numbers: [a, b, c], prompt: `$${a} + ${b} \\times ${c} = \\;?$`, input: 'number', answer: { kind: 'number', value: a + b * c }, hint: 'Multiply first.', explanation: `$${a} + ${b * c} = ${a + b * c}$` };
  } },
  { id: 'dr-compute', title: 'Digital roots', concepts: ['dr-compute', 'dr-nine', 'dr-shuffle', 'dr-sum'], gen: (r) => {
    const n = int(r, 100, 99999);
    return { numbers: [n], prompt: `What is $\\text{dr}(${n})$?`, input: 'number', answer: { kind: 'number', value: digitalRoot(n) }, hint: 'Add the digits; repeat until one digit is left.', explanation: `$\\text{dr}(${n}) = ${digitalRoot(n)}$` };
  } },
  { id: 'mod-remainder', title: 'Remainders mod 9', concepts: ['mod-remainder', 'mod-add', 'mod-congruence'], gen: (r) => {
    const n = int(r, 10, 999);
    return { numbers: [n, 9], prompt: `What is $${n} \\bmod 9$?`, input: 'number', answer: { kind: 'number', value: n % 9 }, hint: 'Use the digit sum — but write 0 where the digital root says 9.', explanation: `$${n} = 9 \\times ${Math.floor(n / 9)} + ${n % 9}$` };
  } },
];

export const templatesFor = (conceptId: string) => PRACTICE_TEMPLATES.filter((t) => t.concepts.includes(conceptId));
export const getTemplate = (id: string) => PRACTICE_TEMPLATES.find((t) => t.id === id);

export function makeProblem(templateId: string, seed: number): Problem {
  const t = getTemplate(templateId);
  if (!t) throw new Error(`Unknown practice template ${templateId}`);
  const g = t.gen(mulberry32(seed));
  return {
    templateId, numbers: g.numbers,
    step: { kind: 'question', id: `${templateId}-${seed}`, prompt: g.prompt, input: g.input, answer: g.answer, hints: [g.hint], explanation: g.explanation, conceptId: t.concepts[0], inputHint: g.input === 'fraction' ? 'Any equivalent fraction is fine.' : undefined },
  };
}

/** AI wording is accepted only if it mentions every number of the problem and no others. */
export function verifyWording(text: string, p: Problem): boolean {
  const found = (text.replace(/,(?=\d{3}\b)/g, '').match(/\d+(?:\.\d+)?/g) ?? []).map(Number);
  if (!found.length) return false;
  const allowed = new Set(p.numbers);
  return found.every((n) => allowed.has(n)) && p.numbers.every((n) => found.includes(n));
}
