import { allLessons, allCourses, getLesson } from './registry';
import { checkAnswer } from './check';
import type { QuestionStep } from './types';
import { WIDGET_TYPES } from '../widgets';

const lessons = allLessons();

test('there are lessons', () => { expect(lessons.length).toBeGreaterThan(0); });

describe.each(lessons.map((l) => [l.id, l] as const))('lesson %s', (_id, lesson) => {
  test('unique step ids', () => {
    const ids = lesson.steps.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  test('belongs to a course that lists it', () => {
    const c = allCourses().find((x) => x.id === lesson.courseId);
    expect(c, `course ${lesson.courseId}`).toBeDefined();
    expect(c!.lessonIds).toContain(lesson.id);
  });
  test('questions are complete and self-consistent', () => {
    for (const s of lesson.steps) {
      if (s.kind !== 'question') continue;
      const q = s as QuestionStep;
      expect(q.hints.length, `${q.id} hints`).toBeGreaterThan(0);
      expect(q.explanation.length, `${q.id} explanation`).toBeGreaterThan(0);
      expect(q.conceptId, `${q.id} conceptId`).toBeTruthy();
      const a = q.answer;
      if (a.kind === 'choice') expect(q.options!.map((o) => o.id), `${q.id} choice`).toContain(a.correct);
      if (a.kind === 'number') expect(checkAnswer(q, String(a.value)).correct, `${q.id} number`).toBe(true);
      if (a.kind === 'fraction') expect(checkAnswer(q, `${a.value[0]}/${a.value[1]}`).correct, `${q.id} fraction`).toBe(true);
      if (a.kind === 'order') expect([...a.correct].sort()).toEqual(q.options!.map((o) => o.id).sort());
      for (const m of q.misconceptions ?? []) {
        // a misconception must never match the correct answer
        const right = a.kind === 'number' ? String(a.value) : a.kind === 'fraction' ? `${a.value[0]}/${a.value[1]}` : a.kind === 'choice' ? a.correct : null;
        if (right !== null) expect(m.match(right), `${q.id} misconception ${m.id} matches the answer`).toBe(false);
      }
    }
  });
  test('widgets exist', () => {
    for (const s of lesson.steps) {
      const ws = [('widget' in s ? s.widget : undefined), (s.kind === 'question' ? s.explanationWidget : undefined)];
      for (const w of ws) if (w) expect(WIDGET_TYPES).toContain(w.type);
    }
  });
});

test('translation term ids are unique across the app', () => {
  const ids = lessons.flatMap((l) => l.steps.filter((s) => s.kind === 'translate').map((s) => (s as { termId: string }).termId));
  expect(new Set(ids).size).toBe(ids.length);
});

test('ready courses resolve every lesson', () => {
  for (const c of allCourses().filter((x) => x.status === 'ready')) for (const id of c.lessonIds) expect(getLesson(id), id).toBeDefined();
});

test('digital-root intro uses no modular jargon', () => {
  for (const l of lessons.filter((x) => x.courseId === 'dr-intro')) {
    expect(JSON.stringify(l.steps)).not.toMatch(/\bmod(ulo|ular)?\b|≡|congruen/i);
  }
});

import { hasArt } from '../ui/art';
test('every referenced illustration exists', () => {
  const ids = new Set<string>();
  for (const l of lessons) {
    if (l.art) ids.add(l.art);
    for (const s of l.steps) if ('art' in s && s.art) ids.add(s.art);
  }
  for (const id of ids) expect(hasArt(id), `art ${id}`).toBe(true);
});

import { PUZZLES } from './puzzles';
test('puzzles are complete and self-consistent', () => {
  for (const pz of PUZZLES) {
    expect(hasArt(pz.art), pz.art).toBe(true);
    for (const s of pz.lesson.steps) {
      if (s.kind !== 'question') continue;
      if (s.art) expect(hasArt(s.art)).toBe(true);
      const a = s.answer;
      if (a.kind === 'number') expect(checkAnswer(s, String(a.value)).correct, pz.id).toBe(true);
      if (a.kind === 'choice') expect(s.options!.map((o) => o.id)).toContain(a.correct);
      expect(s.hints.length).toBeGreaterThan(0);
    }
  }
});
