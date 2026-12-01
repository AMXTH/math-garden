/** Small authoring helpers so lesson files read like scripts. */
import { parseFraction, equals, frac } from '../math/fraction';
import type { ArtId, Claim, ExplainStep, ExploreStep, Misconception, QuestionStep, Rich, StoryStep, TranslateStep, WidgetConfig } from './types';

type QOpts = { hints: Rich[]; explanation: Rich; conceptId: string; misconceptions?: Misconception[]; widget?: WidgetConfig; explanationWidget?: WidgetConfig; art?: ArtId; inputHint?: string; claim?: Claim };

export const choice = (id: string, prompt: Rich, options: [string, Rich][], correct: string, o: QOpts): QuestionStep =>
  ({ kind: 'question', id, prompt, input: 'choice', options: options.map(([oid, label]) => ({ id: oid, label })), answer: { kind: 'choice', correct }, ...o });

export const number = (id: string, prompt: Rich, value: number, o: QOpts & { tolerance?: number }): QuestionStep => {
  const { tolerance, ...rest } = o;
  return { kind: 'question', id, prompt, input: 'number', answer: { kind: 'number', value, tolerance }, ...rest };
};

export const fraction = (id: string, prompt: Rich, value: [number, number], o: QOpts & { strict?: boolean }): QuestionStep => {
  const { strict, ...rest } = o;
  return { kind: 'question', id, prompt, input: 'fraction', answer: { kind: 'fraction', value, allowEquivalent: !strict }, ...rest };
};

export const widgetQ = (id: string, prompt: Rich, widget: WidgetConfig, test: (v: never) => boolean, o: Omit<QOpts, 'widget'>): QuestionStep =>
  ({ kind: 'question', id, prompt, input: 'widget', widget, answer: { kind: 'widget', test: test as (v: unknown) => boolean }, ...o });

export const order = (id: string, prompt: Rich, items: [string, Rich][], correct: string[], o: QOpts): QuestionStep =>
  ({ kind: 'question', id, prompt, input: 'order', options: items.map(([oid, label]) => ({ id: oid, label })), answer: { kind: 'order', correct }, ...o });

export const explain = (id: string, title: string, body: Rich, extra: Partial<ExplainStep> = {}): ExplainStep => ({ kind: 'explain', id, title, body, ...extra });
export const explore = (id: string, prompt: Rich, widget: WidgetConfig, extra: Partial<ExploreStep> = {}): ExploreStep => ({ kind: 'explore', id, prompt, widget, ...extra });
export const story = (id: string, body: Rich, extra: Partial<StoryStep> = {}): StoryStep => ({ kind: 'story', id, body, ...extra });
export const translate = (id: string, termId: string, term: string, intuition: Rich, formal: Rich, example?: Rich): TranslateStep =>
  ({ kind: 'translate', id, termId, term, intuition, formal, example });

const norm = (r: unknown) => String(r ?? '').replace(/\s+/g, '').replace(/−/g, '-');
/** Misconception matched when the learner typed exactly this (whitespace-insensitive). */
export const typed = (id: string, value: string | number, feedback: Rich, widget?: WidgetConfig): Misconception =>
  ({ id, match: (r) => norm(r) === norm(value), feedback, widget });
/** Misconception matched when the learner's fraction equals this value. */
export const fracEq = (id: string, value: [number, number], feedback: Rich, widget?: WidgetConfig): Misconception =>
  ({ id, match: (r) => { const f = parseFraction(String(r ?? '')); return !!f && equals(f, frac(...value)); }, feedback, widget });
/** Misconception matched when the learner picked this option. */
export const picked = (id: string, optionId: string, feedback: Rich, widget?: WidgetConfig): Misconception =>
  ({ id, match: (r) => r === optionId, feedback, widget });

export const bar = (parts: number, shaded = 0, props: Record<string, unknown> = {}): WidgetConfig => ({ type: 'fractionBar', initial: { parts, shaded }, props });
export const pie = (parts: number, shaded = 0, props: Record<string, unknown> = {}): WidgetConfig => ({ type: 'fractionCircle', initial: { parts, shaded }, props });
