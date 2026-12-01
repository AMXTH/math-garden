import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import MapScreen from './MapScreen';
import Today from './Today';
import { progressStore, emptyData } from '../store/progress';
import { prereqsMet } from '../content/progressMath';
import type { Course } from '../content/types';

beforeEach(() => progressStore.getState().replaceData(emptyData()));

test('Map renders all 14 tracks and expands one', () => {
  render(<MemoryRouter><MapScreen /></MemoryRouter>);
  expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(14);
  fireEvent.click(screen.getByRole('button', { name: /Fractions, Ratios & Percent/ }));
  expect(screen.getByRole('link', { name: /What a Fraction Is/ })).toBeInTheDocument();
});

test('Today shows Continue for an in-progress lesson', () => {
  progressStore.getState().saveStep('f1-equal-shares', 3, { correct: true, attempts: 1, hintsUsed: 0 }, 'x', '2026-12-01');
  render(<MemoryRouter><Routes><Route path="/" element={<Today />} /></Routes></MemoryRouter>);
  expect(screen.getByText('Same Amount, Different Names')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Continue/ })).toHaveAttribute('href', '/lesson/f1-equal-shares');
});

test('Today suggests a first lesson for a brand-new learner', () => {
  render(<MemoryRouter><Today /></MemoryRouter>);
  expect(screen.getByRole('link', { name: /Start/ })).toBeInTheDocument();
});

test('prereqs: soft lock logic', () => {
  const a: Course = { id: 'a', trackId: 't', title: 'A', blurb: '', prereqs: [], lessonIds: ['x'], status: 'ready' };
  const b: Course = { ...a, id: 'b', prereqs: ['a'] };
  const lookup = (id: string) => (id === 'a' ? a : undefined);
  expect(prereqsMet(b, emptyData(), lookup)).toBe(false);
  const d = emptyData(); d.lessons.x = { stepIndex: 0, completed: true, correct: 0, total: 0 };
  expect(prereqsMet(b, d, lookup)).toBe(true);
});

import CourseScreen from './CourseScreen';
test('soft lock allows entry', () => {
  render(<MemoryRouter initialEntries={['/course/fractions-2']}><Routes><Route path="/course/:courseId" element={<CourseScreen />} /><Route path="/lesson/:id" element={<p>lesson page</p>} /></Routes></MemoryRouter>);
  expect(screen.getByText(/builds on/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Start anyway' }));
  expect(screen.getByText('lesson page')).toBeInTheDocument();
});
