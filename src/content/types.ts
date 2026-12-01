/** Markdown-lite: **bold**, *em*, $katex$, blank line = paragraph. */
export type Rich = string;

export type WidgetType =
  | 'fractionBar' | 'fractionCircle' | 'numberLine' | 'areaGrid' | 'balance'
  | 'modClock' | 'drTable' | 'functionMachine' | 'circleWrap' | 'digitChain' | 'kaprekar' | 'kaprekarAtlas' | 'ringSequence';
/** Level of a claim: proven fact, observed pattern (no proof), or open question. */
export type Claim = 'proven' | 'pattern' | 'open';
export type WidgetConfig = { type: WidgetType; props?: Record<string, unknown>; initial?: unknown };

export type AnswerSpec =
  | { kind: 'choice'; correct: string }
  | { kind: 'number'; value: number; tolerance?: number }
  | { kind: 'fraction'; value: [number, number]; allowEquivalent: boolean }
  | { kind: 'widget'; test: (v: unknown) => boolean }
  | { kind: 'order'; correct: string[] };

export type Misconception = { id: string; match: (response: unknown) => boolean; feedback: Rich; widget?: WidgetConfig };

export type ArtId = string;

export type ExploreStep = { kind: 'explore'; id: string; prompt: Rich; widget: WidgetConfig; art?: ArtId; cta?: string };
export type QuestionStep = {
  kind: 'question'; id: string; prompt: Rich; widget?: WidgetConfig;
  input: 'choice' | 'number' | 'fraction' | 'widget' | 'order';
  options?: { id: string; label: Rich }[];
  answer: AnswerSpec; hints: Rich[]; misconceptions?: Misconception[];
  explanation: Rich; explanationWidget?: WidgetConfig; conceptId: string; art?: ArtId; claim?: Claim;
  /** Shown under the input, e.g. "Type a fraction like 3/4". */
  inputHint?: string;
};
export type ExplainStep = { kind: 'explain'; id: string; title: string; body: Rich; art?: ArtId; widget?: WidgetConfig; claim?: Claim };
export type TranslateStep = { kind: 'translate'; id: string; termId: string; term: string; intuition: Rich; formal: Rich; example?: Rich };
export type StoryStep = { kind: 'story'; id: string; title?: string; body: Rich; art?: ArtId; claim?: Claim };
export type Step = ExploreStep | QuestionStep | ExplainStep | TranslateStep | StoryStep;

export type Lesson = { id: string; courseId: string; title: string; blurb: string; minutes?: number; art?: ArtId; steps: Step[] };
export type Course = {
  id: string; trackId: string; title: string; blurb: string; prereqs: string[];
  lessonIds: string[]; status: 'ready' | 'soon'; art?: ArtId;
};
export type Track = { id: string; title: string; blurb: string; color: string; courses: Course[] };

export type CheckResult = { correct: boolean; misconceptionId?: string };

export type PlacementAttempt = {
  id: string; date: string; label?: string;
  results: Record<string, number>;
  answers: { itemId: string; correct: boolean }[];
};
