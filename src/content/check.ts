import { equals, frac, parseFraction, sameForm, simplify } from '../math/fraction';
import type { CheckResult, QuestionStep } from './types';

function parseNumber(r: unknown): number | null {
  if (typeof r === 'number') return Number.isFinite(r) ? r : null;
  if (typeof r !== 'string') return null;
  const s = r.trim().replace(/−/g, '-').replace(/,/g, '');
  if (!s) return null;
  if (/^-?\d*\.?\d+$/.test(s)) return parseFloat(s);
  const f = parseFraction(s);
  return f ? f.n / f.d : null;
}

function isCorrect(step: QuestionStep, response: unknown): boolean {
  const a = step.answer;
  switch (a.kind) {
    case 'choice': return response === a.correct;
    case 'number': {
      const v = parseNumber(response);
      if (v === null) return false;
      return Math.abs(v - a.value) <= (a.tolerance ?? 1e-9);
    }
    case 'fraction': {
      const f = typeof response === 'string' ? parseFraction(response) : null;
      if (!f) return false;
      const target = frac(a.value[0], a.value[1]);
      return a.allowEquivalent ? equals(f, target) : sameForm(simplify(f), simplify(target)) && sameForm(f, target);
    }
    case 'order':
      return Array.isArray(response) && response.length === a.correct.length && response.every((x, i) => x === a.correct[i]);
    case 'widget':
      try { return a.test(response) === true; } catch { return false; }
  }
}

/** Grades a learner response. Never throws. Reports the first matching misconception on a wrong answer. */
export function checkAnswer(step: QuestionStep, response: unknown): CheckResult {
  if (isCorrect(step, response)) return { correct: true };
  for (const m of step.misconceptions ?? []) {
    try { if (m.match(response)) return { correct: false, misconceptionId: m.id }; } catch { /* ignore */ }
  }
  return { correct: false };
}
