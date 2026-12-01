import { PRACTICE_TEMPLATES, makeProblem, verifyWording, templatesFor } from './practice';
import { checkAnswer } from '../content/check';

test('every template produces problems its own answer checks', () => {
  for (const t of PRACTICE_TEMPLATES) {
    for (let seed = 1; seed <= 25; seed++) {
      const p = makeProblem(t.id, seed);
      const a = p.step.answer;
      const resp = a.kind === 'fraction' ? `${a.value[0]}/${a.value[1]}` : a.kind === 'number' ? String(a.value) : '';
      expect(checkAnswer(p.step, resp).correct, `${t.id} seed ${seed}`).toBe(true);
    }
  }
});

test('same seed, same problem', () => {
  expect(makeProblem('frac-add-unlike', 7).step.prompt).toBe(makeProblem('frac-add-unlike', 7).step.prompt);
});

test('templatesFor maps concepts', () => {
  expect(templatesFor('frac-add-unlike').length).toBeGreaterThan(0);
  expect(templatesFor('nope')).toEqual([]);
});

test('generatePractice keeps faithful AI wording and discards wording that alters a number', async () => {
  const { generatePractice } = await import('./client');
  const p = makeProblem('pct-of', 11);
  const [pct, n] = p.numbers;
  const faithful = await generatePractice('pct-of', 1, 11, async () => 'A coat costs ' + n + ' dollars and is ' + pct + '% off. How many dollars do you save?');
  expect(faithful[0].prompt).toContain('A coat costs');
  const altered = await generatePractice('pct-of', 1, 11, async () => 'A coat costs ' + (n + 1) + ' dollars and is ' + pct + '% off. How much do you save?');
  expect(altered[0].prompt).toBe(p.step.prompt);
  const failing = await generatePractice('pct-of', 1, 11, async () => { throw new Error('offline'); });
  expect(failing[0].prompt).toBe(p.step.prompt);
  expect(faithful[0].answer).toEqual(p.step.answer);
});

test('verifyWording rejects AI text that changes or adds numbers', () => {
  const p = makeProblem('solve-two-step', 3);
  const [a, b, c] = p.numbers;
  const good = 'A gym charges ' + b + ' dollars to join and ' + a + ' per visit. You paid ' + c + '. How many visits?';
  expect(verifyWording(good, p)).toBe(true);
  expect(verifyWording(good.replace(String(c), String(c + 1)), p)).toBe(false);
  expect(verifyWording(good + ' Bonus: 999 apples.', p)).toBe(false);
  expect(verifyWording('No numbers at all', p)).toBe(false);
});
