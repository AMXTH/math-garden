import { render, screen, fireEvent, act } from '@testing-library/react';
import { LessonPlayer } from './LessonPlayer';
import type { Lesson } from '../content/types';

const lesson: Lesson = {
  id: 'l1', courseId: 'c1', title: 'Test lesson', blurb: '',
  steps: [
    { kind: 'question', id: 'q1', prompt: 'What is ½ + ⅓?', input: 'fraction', conceptId: 'add-unlike',
      answer: { kind: 'fraction', value: [5, 6], allowEquivalent: true },
      hints: ['Make the pieces the same size.', 'Sixths work for both.'],
      misconceptions: [{ id: 'add-tops-bottoms', match: (r) => String(r).replace(/\s/g, '') === '2/5', feedback: 'Halves and thirds are different-sized pieces.' }],
      explanation: '3/6 + 2/6 = 5/6' },
    { kind: 'translate', id: 't1', termId: 'numerator', term: 'numerator', intuition: 'how many pieces you have', formal: 'the top number' },
  ],
};

function type(s: string) { for (const ch of s) fireEvent.click(screen.getByRole('button', { name: `key ${ch}` })); }

test('misconception feedback, double submit, hints, completion', () => {
  const onStep = vi.fn(); const onFinish = vi.fn();
  render(<LessonPlayer lesson={lesson} onStepComplete={onStep} onFinish={onFinish} onExit={() => {}} />);
  fireEvent.click(screen.getByRole('button', { name: "I'm stuck" }));
  expect(screen.getByText('Make the pieces the same size.')).toBeInTheDocument();
  expect(screen.queryByText('Sixths work for both.')).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Another hint' }));
  expect(screen.getByText('Sixths work for both.')).toBeInTheDocument();

  type('2/5');
  const check = screen.getByRole('button', { name: 'Check' });
  fireEvent.click(check); fireEvent.click(check);
  expect(screen.getByText('Halves and thirds are different-sized pieces.')).toBeInTheDocument();
  expect(onStep).not.toHaveBeenCalled();

  fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
  fireEvent.click(screen.getByRole('button', { name: 'Clear' }));
  type('5/6');
  fireEvent.click(screen.getByRole('button', { name: 'Check' }));
  fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
  expect(onStep).toHaveBeenCalledWith('q1', { correct: true, attempts: 2, hintsUsed: 2 }, 1);

  expect(screen.getByText('how many pieces you have')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
  expect(onStep).toHaveBeenLastCalledWith('t1', { correct: true, attempts: 0, hintsUsed: 0 }, 2);
  fireEvent.click(screen.getByRole('button', { name: 'Finish' }));
  expect(onFinish).toHaveBeenCalled();
});

test('starts at saved step', () => {
  render(<LessonPlayer lesson={lesson} startAt={1} onStepComplete={() => {}} onFinish={() => {}} onExit={() => {}} />);
  expect(screen.getByText('how many pieces you have')).toBeInTheDocument();
});

test('a late tutor reply never shows up on a later step', async () => {
  let resolve!: (s: string) => void;
  const tutor = vi.fn(() => new Promise<string>((r) => { resolve = r; }));
  const q1 = lesson.steps[0];
  const two: Lesson = { ...lesson, steps: [q1, { ...(q1 as object), id: 'q2' } as Lesson['steps'][number]] };
  render(<LessonPlayer lesson={two} onStepComplete={() => {}} onFinish={() => {}} onExit={() => {}} tutor={tutor} />);
  type('5/6');
  fireEvent.click(screen.getByRole('button', { name: 'Check' }));
  fireEvent.click(screen.getByRole('button', { name: 'Why?' }));
  fireEvent.click(screen.getByRole('button', { name: 'Story' }));
  fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
  type('1/9');
  fireEvent.click(screen.getByRole('button', { name: 'Check' }));
  expect(screen.getByRole('button', { name: 'Story' })).toBeInTheDocument();
  await act(async () => { resolve('STALE EXPLANATION'); });
  expect(screen.queryByText('STALE EXPLANATION')).toBeNull();
});
