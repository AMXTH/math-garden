import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { buildReviewLesson } from './buildReview';
import { allLessons } from '../content/registry';
import { progressStore, emptyData } from '../store/progress';
import SessionScreen from '../screens/SessionScreen';
import Dictionary from '../screens/Dictionary';
import { todayISO, addDays } from './scheduler';

beforeEach(() => progressStore.getState().replaceData(emptyData()));

test('buildReviewLesson picks one question per due concept', () => {
  const due = [{ conceptId: 'frac-add-like', intervalDays: 1, due: '2026-12-01', lapses: 0 }, { conceptId: 'dr-compute', intervalDays: 1, due: '2026-12-01', lapses: 0 }];
  const l = buildReviewLesson(due, allLessons(), () => 0);
  expect(l.steps).toHaveLength(2);
  expect(l.steps.map((s) => s.kind === 'question' && s.conceptId)).toEqual(['frac-add-like', 'dr-compute']);
  expect(new Set(l.steps.map((s) => s.id)).size).toBe(2);
});

test('quick session: two due cards, wrong answer reschedules to tomorrow', () => {
  const today = todayISO();
  const d = emptyData();
  d.reviews['dr-compute'] = { conceptId: 'dr-compute', intervalDays: 3, due: today, lapses: 0 };
  d.reviews['dr-nine'] = { conceptId: 'dr-nine', intervalDays: 3, due: today, lapses: 0 };
  progressStore.getState().replaceData(d);
  render(<MemoryRouter initialEntries={['/session/quick']}><Routes><Route path="/session/:size" element={<SessionScreen rng={() => 0} />} /></Routes></MemoryRouter>);
  expect(screen.getByText(/1 of 2/)).toBeInTheDocument();
  // answer wrong by typing 0, reveal, continue
  fireEvent.click(screen.getByRole('button', { name: 'key 0' }));
  fireEvent.click(screen.getByRole('button', { name: 'Check' }));
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
  fireEvent.click(screen.getByRole('button', { name: 'Check' }));
  fireEvent.click(screen.getByRole('button', { name: 'Show me' }));
  fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
  expect(progressStore.getState().data.reviews['dr-compute'].due).toBe(addDays(today, 1));
  expect(screen.getByText(/2 of 2/)).toBeInTheDocument();
});

test('quick session with nothing due shows a friendly empty state', () => {
  render(<MemoryRouter initialEntries={['/session/quick']}><Routes><Route path="/session/:size" element={<SessionScreen />} /></Routes></MemoryRouter>);
  expect(screen.getByText(/Nothing to review/)).toBeInTheDocument();
});

test('dictionary search filters learned terms', () => {
  const d = emptyData(); d.dictionary = ['numerator-denominator', 'digital-root'];
  progressStore.getState().replaceData(d);
  render(<MemoryRouter><Dictionary /></MemoryRouter>);
  expect(screen.getByText('digital root')).toBeInTheDocument();
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'numer' } });
  expect(screen.queryByText('digital root')).toBeNull();
  expect(screen.getByText('numerator & denominator')).toBeInTheDocument();
});
