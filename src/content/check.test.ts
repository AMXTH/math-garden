import { checkAnswer } from './check';
import type { QuestionStep } from './types';

const base = { kind: 'question' as const, id: 'q', prompt: '', hints: ['h'], explanation: 'e', conceptId: 'c' };
const half3: QuestionStep = {
  ...base, input: 'fraction', answer: { kind: 'fraction', value: [5, 6], allowEquivalent: true },
  misconceptions: [{ id: 'add-tops-bottoms', match: (r) => String(r).replace(/\s/g, '') === '2/5', feedback: 'pieces differ' }],
};

test('fraction answers', () => {
  expect(checkAnswer(half3, '5/6')).toEqual({ correct: true });
  expect(checkAnswer(half3, '10/12').correct).toBe(true);
  expect(checkAnswer(half3, '2/5')).toEqual({ correct: false, misconceptionId: 'add-tops-bottoms' });
  expect(checkAnswer(half3, '1/0')).toEqual({ correct: false });
  expect(checkAnswer(half3, 'banana')).toEqual({ correct: false });
  const strict: QuestionStep = { ...half3, answer: { kind: 'fraction', value: [5, 6], allowEquivalent: false } };
  expect(checkAnswer(strict, '10/12').correct).toBe(false);
  expect(checkAnswer(strict, '5/6').correct).toBe(true);
});
test('number, choice, order, widget', () => {
  const num: QuestionStep = { ...base, input: 'number', answer: { kind: 'number', value: 1 / 3, tolerance: 0.01 } };
  expect(checkAnswer(num, '0.333').correct).toBe(true);
  expect(checkAnswer(num, '0.5').correct).toBe(false);
  expect(checkAnswer(num, '').correct).toBe(false);
  const exact: QuestionStep = { ...base, input: 'number', answer: { kind: 'number', value: 5 } };
  expect(checkAnswer(exact, ' 5 ').correct).toBe(true);
  expect(checkAnswer(exact, 5).correct).toBe(true);
  const ch: QuestionStep = { ...base, input: 'choice', options: [{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }], answer: { kind: 'choice', correct: 'b' } };
  expect(checkAnswer(ch, 'b').correct).toBe(true);
  expect(checkAnswer(ch, 'a').correct).toBe(false);
  const ord: QuestionStep = { ...base, input: 'order', answer: { kind: 'order', correct: ['x', 'y', 'z'] } };
  expect(checkAnswer(ord, ['x', 'y', 'z']).correct).toBe(true);
  expect(checkAnswer(ord, ['y', 'x', 'z']).correct).toBe(false);
  const spy = vi.fn((v: unknown) => v === 3);
  const w: QuestionStep = { ...base, input: 'widget', answer: { kind: 'widget', test: spy } };
  expect(checkAnswer(w, 3).correct).toBe(true);
  expect(spy).toHaveBeenCalledWith(3);
  const throwing: QuestionStep = { ...base, input: 'widget', answer: { kind: 'widget', test: () => { throw new Error('x'); } } };
  expect(checkAnswer(throwing, null).correct).toBe(false);
});
