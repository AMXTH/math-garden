# Math Garden Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A mobile-first, offline-capable PWA that teaches math from fractions to calculus Brilliant-style (problem-first, interactive widgets, immediate feedback), with placement/growth map, spaced review, translation dictionary, and a rigorous digital-roots thread.

**Architecture:** React + TypeScript SPA built with Vite. Content is typed TS data (lessons = arrays of steps referencing widgets and answer specs), validated by tests. Pure math/logic modules (fractions, digital roots, answer checking, scheduler, placement) are framework-free and unit-tested. Local-first persistence in IndexedDB via a single progress store; Firebase sync and the Claude proxy are optional adapters behind config.

**Tech Stack:** Node 22, Vite 8, React 19, TypeScript, react-router-dom 7, zustand 5, idb 8, KaTeX, vite-plugin-pwa, Vitest + @testing-library/react, Playwright (preinstalled Chromium), Firebase JS SDK 13 (lazy), Cloudflare Worker (proxy, plain TS).

**Spec:** `docs/superpowers/specs/2026-12-01-math-garden-design.md`

## Global Constraints

- Mobile-first: every screen and widget usable at 384×832 CSS px, one thumb; no horizontal page scroll.
- Every drag interaction has a tap/step alternative (buttons or +/−).
- Respect `prefers-reduced-motion`.
- Illustrations: hand-authored SVG, objects only, never people; each depicts the concept.
- No Brilliant names, art, copy, or lesson content.
- No AI-generated problem is shown unless its answer is machine-verified; app never ships the API key.
- App fully usable offline and without Firebase/AI configured.
- Personal seed data (warm-up results) lives in `src/seed/`, separate from content.
- Tone: adult, warm, never condescending; no guilt messaging around streaks.
- Digital-root intro course uses no "mod"/"modulo"/"≡" vocabulary.

## Review Focus

1. Reload mid-lesson → learner resumes at the same step, no progress lost. (Task 6 test `resumes lesson at saved step`.)
2. Fraction answers typed in unexpected forms ("3/4", " 6 / 8 ", "0.75", "¾") → equivalent forms accepted when the step allows equivalence; zero denominator rejected without crash. (Task 2 tests.)
3. IndexedDB unavailable (private mode/blocked) → app still runs in memory and warns once. (Task 6 test `falls back to memory store`.)
4. Rapid double-tap on "Check" → answer graded once, attempts counted once. (Task 5 test `ignores double submit`.)
5. Learner opens a course whose prerequisites aren't met → soft warning, can continue anyway. (Task 9 test `soft lock allows entry`.)

---

## File Structure

```
src/
  math/fraction.ts        Frac type, gcd, simplify, add/sub/mul/div, compare, parseFraction
  math/digitalRoot.ts     digitalRoot, drTable, drSequence, fibonacciDR, kaprekarStep
  content/types.ts        Track, Course, Lesson, Step, AnswerSpec, Misconception, WidgetConfig
  content/check.ts        checkAnswer
  content/curriculum.ts   TRACKS: full map with courses + prereqs (+ stubs)
  content/registry.ts     lesson lookup by id; course → lessons
  content/lessons/<course-id>/<lesson-id>.ts
  content/dictionary.ts   translation-card registry (derived from steps)
  review/scheduler.ts     review card scheduling
  placement/items.ts      placement item bank keyed to course ids
  placement/engine.ts     adaptive placement
  store/db.ts             IndexedDB adapter (+ memory fallback)
  store/progress.ts       zustand store; persistence; export/import
  seed/warmup-2026-12-01.ts
  widgets/*.tsx           FractionBar, FractionCircle, NumberLine, AreaGrid, BalanceScale,
                          ModClock, DRTable, FunctionMachine, CircleWrap
  lesson/LessonPlayer.tsx, steps/*.tsx, Feedback.tsx, Hints.tsx, MathText.tsx
  screens/Today, MapScreen, CourseScreen, LessonScreen, Placement, Growth,
          Dictionary, Puzzles, Settings
  ui/tokens.css, ui/components/*.tsx, ui/art/*.tsx
  ai/client.ts            proxy client + verified practice generation
  sync/firebase.ts        optional auth + Firestore sync
worker/ai-proxy.ts        Cloudflare Worker
e2e/*.spec.ts             Playwright
```

---

### Task 1: Scaffold, design tokens, app shell

**Files:** Create `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `src/main.tsx`, `src/App.tsx`, `src/ui/tokens.css`, `src/ui/components/{Button,Card,ProgressBar,TabBar}.tsx`, `public/icon.svg`, `src/App.test.tsx`

**Interfaces:**
- Produces: routes `/` (Today), `/map`, `/course/:courseId`, `/lesson/:lessonId`, `/placement`, `/growth`, `/dictionary`, `/puzzles`, `/settings`; bottom `TabBar` with Today · Map · Growth · More.
- CSS tokens: `--paper #F4EFE6`, `--ink #141414`, `--signal #F0412A`, `--cobalt #2F5BEA`, `--sage #C9D8A6`, `--butter #F2DE8A`, `--lilac #D9C6F0`, `--card #FFFFFF`, `--muted #6B665E`; dark theme variants; display font "Fraunces", UI font "Inter Tight" (Google Fonts, with system fallback).

- [ ] **Step 1:** `npm create vite` equivalent by hand (react-ts), install deps listed in Tech Stack + vitest, jsdom, @testing-library/react.
- [ ] **Step 2: Failing test** `App.test.tsx`: renders at `/` and shows tab labels `Today`, `Map`, `Growth`, `More`.
- [ ] **Step 3:** Implement shell with router + TabBar + placeholder screens; configure vite-plugin-pwa (`registerType: 'autoUpdate'`, manifest name "Math Garden", `display: 'standalone'`, theme `#F4EFE6`).
- [ ] **Step 4:** `npx vitest run` → PASS; `npm run build` → succeeds, emits `sw.js`.
- [ ] **Step 5:** Commit `feat: app shell, tokens, PWA`.

### Task 2: Math core — fractions and digital roots

**Files:** Create `src/math/fraction.ts`, `src/math/digitalRoot.ts`, tests alongside (`*.test.ts`).

**Interfaces (Produces):**
- `type Frac = { n: number; d: number }`
- `frac(n, d): Frac` (throws on d=0, normalizes sign), `simplify(f)`, `add/sub/mul/div(a,b): Frac`, `compare(a,b): -1|0|1`, `equals(a,b): boolean` (value), `sameForm(a,b)` (identical n,d), `toNumber(f)`
- `parseFraction(s: string): Frac | null` — accepts "3/4", " 6 / 8 ", "0.75", "¾"/"½"/"⅓"/"⅔"/"¼", "1 1/2", integers; returns null for garbage or zero denominator.
- `digitalRoot(n: number | bigint): number` (0 → 0; otherwise 1–9)
- `drTable(size = 9): number[][]` (row i, col j = dr((i+1)(j+1)))
- `drSequence(seq: number[]): number[]`
- `fibonacciDR(count: number): number[]`
- `kaprekarStep(n: number, digits: 3|4): number`

- [ ] **Step 1: Failing tests** with exact values: `add(frac(1,2),frac(1,3))` equals `frac(5,6)`; `compare(frac(3,4),frac(2,3)) === 1`; `parseFraction('¾')` equals 3/4; `parseFraction('6 / 8')` value-equals 3/4; `parseFraction('1/0') === null`; `parseFraction('abc') === null`; `digitalRoot(4738) === 4`; `digitalRoot(4747) === 4`; `digitalRoot(0) === 0`; `drTable()[2]` (row 3) `=== [3,6,9,3,6,9,3,6,9]`; for all i,j: `drTable()[i][j] + drTable()[7-i][j]` ≡ 9 (sum is 9 or 18 → dr 9) — rows n and 9−n complement; `fibonacciDR(48).slice(24)` equals `.slice(0,24)`; `kaprekarStep(3524,4) === 3087`; iterating from 3524 reaches 6174 within 7 steps.
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement. **Step 4:** Run → PASS. **Step 5:** Commit `feat: fraction and digital-root math core`.

### Task 3: Content model and answer checking

**Files:** Create `src/content/types.ts`, `src/content/check.ts`, `src/content/check.test.ts`

**Interfaces (Produces):**
```ts
type Rich = string; // markdown-lite: **bold**, *em*, $katex$, newlines
type AnswerSpec =
  | { kind: 'choice'; correct: string }                    // option id
  | { kind: 'number'; value: number; tolerance?: number }
  | { kind: 'fraction'; value: [number, number]; allowEquivalent: boolean }
  | { kind: 'widget'; test: (v: unknown) => boolean }
  | { kind: 'order'; correct: string[] };
type Misconception = { id: string; match: (response: unknown) => boolean; feedback: Rich; widget?: WidgetConfig };
type WidgetConfig = { type: WidgetType; props: Record<string, unknown> };
type WidgetType = 'fractionBar'|'fractionCircle'|'numberLine'|'areaGrid'|'balance'|'modClock'|'drTable'|'functionMachine'|'circleWrap';
type Step =
  | { kind: 'explore'; id: string; prompt: Rich; widget: WidgetConfig; art?: ArtId }
  | { kind: 'question'; id: string; prompt: Rich; widget?: WidgetConfig;
      input: 'choice'|'number'|'fraction'|'widget'|'order';
      options?: { id: string; label: Rich }[]; answer: AnswerSpec;
      hints: Rich[]; misconceptions?: Misconception[]; explanation: Rich; conceptId: string }
  | { kind: 'explain'; id: string; title: string; body: Rich; art?: ArtId; widget?: WidgetConfig }
  | { kind: 'translate'; id: string; termId: string; intuition: Rich; formal: Rich; example?: Rich }
  | { kind: 'story'; id: string; body: Rich; art?: ArtId };
type Lesson = { id: string; courseId: string; title: string; blurb: string; steps: Step[] };
type Course = { id: string; trackId: string; title: string; blurb: string; prereqs: string[]; lessonIds: string[]; status: 'ready'|'soon' };
type Track = { id: string; title: string; color: string; courses: Course[] };
type CheckResult = { correct: boolean; misconceptionId?: string };
function checkAnswer(step: QuestionStep, response: unknown): CheckResult;
```
- [ ] **Step 1: Failing tests:** fraction spec 5/6 with allowEquivalent accepts "10/12", rejects "2/5" and returns `misconceptionId: 'add-tops-bottoms'` when that misconception is supplied; with `allowEquivalent:false` rejects "10/12"; number spec with tolerance 0.01 accepts 0.333 for 1/3; choice; order; widget test function invoked; unparseable input → `{correct:false}` (no throw).
- [ ] **Step 2–4:** fail → implement → pass. **Step 5:** Commit `feat: content model and answer checking`.

### Task 4: Widgets (core set)

**Files:** Create `src/widgets/{FractionBar,FractionCircle,NumberLine,AreaGrid,BalanceScale,ModClock,DRTable,FunctionMachine,CircleWrap}.tsx`, `src/widgets/index.tsx` (`renderWidget(config, value, onChange)`), `src/widgets/widgets.test.tsx`

**Interfaces:** Every widget is `({ value, onChange, ...props }) => JSX` with SVG viewBox scaling to container width. Values:
- FractionBar `{parts:number; shaded:number}` props `{maxParts=12, lockParts?, compareWith?: [n,d]}` — +/− parts, tap segments to shade.
- FractionCircle same value shape, pie slices.
- NumberLine `{points:number[]}` props `{min,max,step,ticks, snap}` — drag or tap-to-place; `jumps?` arcs.
- AreaGrid `{rows:number; cols:number; shadedRows:number; shadedCols:number}`.
- BalanceScale `{left: Term[]; right: Term[]}` with `Term = {kind:'x'|'unit'; count:number}`; ops buttons "−1 both", "÷ both"; tilts if unequal (x has hidden value prop `xValue`).
- ModClock `{position:number; path:number[]}` props `{n=9, labels?: 'digits'|'dr', stepBy?, multiplyBy?}` — draws the orbit path.
- DRTable `{revealed:boolean[][]; highlight?: 'rows'|'mirror'|'369'|'124875'|'color'}` — tap cells to reveal dr(i·j).
- FunctionMachine `{input:number}` props `{rule:(x)=>number; ruleLabel?:string; hidden:boolean}`.
- CircleWrap `{n:number; k:number}` — draws chord i→k·i mod n (star polygons/times tables).

- [ ] **Step 1: Failing tests** (RTL): FractionBar tapping 3 of 4 segments → `onChange({parts:4,shaded:3})`; "+" button increases parts; ModClock with multiplyBy 2 from 1 produces path `[1,2,4,8,7,5,1]`; DRTable cell (3,3) reveals "9"; BalanceScale "−1 both" on `3x+5 = 20` yields `3x+4 = 19`.
- [ ] **Step 2–4:** fail → implement → pass. Visual check via Playwright screenshot at 384×832 of a `/dev/widgets` gallery route (dev only).
- [ ] **Step 5:** Commit `feat: core interactive widgets`.

### Task 5: Lesson player

**Files:** Create `src/lesson/LessonPlayer.tsx`, `src/lesson/steps/{ExploreStep,QuestionStep,ExplainStep,TranslateStep,StoryStep}.tsx`, `src/lesson/Feedback.tsx`, `src/lesson/Hints.tsx`, `src/lesson/MathText.tsx`, `src/lesson/LessonPlayer.test.tsx`

**Interfaces:**
- `LessonPlayer({ lesson, startAt?: number, onStepComplete(stepId, result: {correct:boolean; attempts:number; hintsUsed:number}), onFinish() })`
- `MathText({ text: Rich })` renders markdown-lite + KaTeX.
- Flow: question shows Check; wrong → Feedback (misconception feedback/widget if matched, else generic "not quite" + Try again / Show me); after 2 wrong, explanation offered. "I'm stuck" reveals hints tier by tier. Continue advances; top progress bar.
- [ ] **Step 1: Failing tests:** wrong fraction "2/5" on the ½+⅓ step shows the misconception text; double-click Check → `onStepComplete` not yet called and attempts counted once (`ignores double submit`); hints reveal in order; translate step calls `onStepComplete`; finishing calls `onFinish`.
- [ ] **Step 2–4:** fail → implement → pass. **Step 5:** Commit `feat: lesson player`.

### Task 6: Progress store and persistence

**Files:** Create `src/store/db.ts`, `src/store/progress.ts`, `src/store/progress.test.ts`, `src/review/scheduler.ts`, `src/review/scheduler.test.ts`

**Interfaces (Produces):**
```ts
type ReviewCard = { conceptId: string; intervalDays: number; due: string /*ISO date*/; lapses: number };
schedule(card: ReviewCard | undefined, conceptId: string, correct: boolean, today: string): ReviewCard
// intervals ladder [1,3,7,16,35,80]; correct → next rung; wrong → back two rungs (min 1), lapses+1
type ProgressState = {
  lessons: Record<string, { stepIndex: number; completed: boolean; completedAt?: string }>;
  mastery: Record<string /*courseId*/, number /*0..1*/>;
  reviews: Record<string /*conceptId*/, ReviewCard>;
  placements: PlacementAttempt[];
  dictionary: string[] /*termIds*/;
  activity: Record<string /*YYYY-MM-DD*/, number /*minutes*/>;
};
useProgress: zustand store with actions saveStep(lessonId, stepIndex, result, conceptId?), completeLesson(lessonId), addPlacement(a), learnTerm(termId), dueReviews(today): ReviewCard[], exportJSON(): string, importJSON(s): void
```
Persist the whole state under one IDB key, debounced 300ms; hydrate on boot; memory fallback when IDB open throws.
- [ ] **Step 1: Failing tests:** scheduler ladder (1→3→7; wrong from 7 → 1, lapses 1); `resumes lesson at saved step` (save step 4, rehydrate new store instance from same db → stepIndex 4); `falls back to memory store` (db open throws → actions still work, `persistence === 'memory'`); export→import round-trip equality; import rejects malformed JSON without wiping state.
- [ ] **Step 2–4:** fail → implement → pass (use `fake-indexeddb` in tests). **Step 5:** Commit `feat: local-first progress store and review scheduler`.

### Task 7: Thin slice — first playable fractions lessons + DR intro lesson 1

**Files:** Create `src/content/curriculum.ts` (initially with `fractions-1` and `dr-intro`), `src/content/registry.ts`, lessons `src/content/lessons/fractions-1/{f1-what-is-a-fraction,f1-equal-shares}.ts`, `src/content/lessons/dr-intro/dr1-meet-the-digital-root.ts`, `src/screens/LessonScreen.tsx`, `src/screens/CourseScreen.tsx`, `src/content/validate.test.ts`, `e2e/lesson.spec.ts`, `playwright.config.ts`

**Interfaces:** `getLesson(id)`, `getCourse(id)`, `allLessons()`; LessonScreen wires LessonPlayer to `useProgress`.
- [ ] **Step 1: Failing validation test** (`validate.test.ts`) over `allLessons()`: unique step ids; every question has ≥1 hint and an explanation and a conceptId; every `choice` answer id exists in options; every fraction/number answer passes `checkAnswer` with its own canonical value; every `translate.termId` is unique across the app; every course `lessonIds` resolves when status `ready`; DR-intro text contains none of /mod(ulo)?\b|≡/i.
- [ ] **Step 2:** Write the lessons (problem-first; 8–15 steps each).
- [ ] **Step 3: e2e** `lesson.spec.ts` at 384×832: open `/lesson/f1-what-is-a-fraction`, complete first question via widget, reload, assert same step shown.
- [ ] **Step 4:** `npx vitest run && npx playwright test --trace off` → PASS; screenshot review.
- [ ] **Step 5:** Commit `feat: first playable lessons (thin slice)`.

### Task 8: Illustration set

**Files:** Create `src/ui/art/index.tsx` (`Art({id})`, `type ArtId`), `src/ui/art/*.tsx`
- Flat geometric SVG, palette ink/signal/cobalt/butter, thick strokes, offset shadow block (ref_03). Objects: pie/fraction plate, measuring cup, scale/balance, clock-wheel (9), number line ruler, grid tile, gears/function machine, magnifier, seed/sprout (growth), compass+circle, wave, key, lock, book/dictionary, puzzle piece.
- [ ] **Step 1: Failing test:** every `ArtId` referenced in content exists in the art registry (add to `validate.test.ts`).
- [ ] **Step 2:** Draw. **Step 3:** Gallery screenshot review at `/dev/art`. **Step 4:** Commit `feat: illustration set`.

### Task 9: Curriculum map, course screens, Today screen

**Files:** Modify `src/content/curriculum.ts` (all 14 tracks with courses; unbuilt → `status:'soon'`), create `src/screens/{MapScreen,Today}.tsx`, `src/screens/screens.test.tsx`
- Map: tracks as big colored circles (ref_02) in a vertical scroll; tap → course list; course card shows mastery ring + "coming soon" state.
- Today: "Continue" card (current lesson), review count, session size picker Quick (~3 min, reviews only) / Standard (one lesson) / Full (reviews + lesson + puzzle), "days learned this week" dots.
- [ ] **Step 1: Failing tests:** `soft lock allows entry` (course with unmet prereqs shows warning text "builds on" and a "Start anyway" button that navigates); Map renders 14 tracks; Today shows Continue for an in-progress lesson; Quick session with 0 due reviews shows a friendly empty state.
- [ ] **Step 2–4:** fail → implement → pass. **Step 5:** Commit `feat: map, courses, today`.

### Task 10: Placement test and growth map

**Files:** Create `src/placement/items.ts`, `src/placement/engine.ts`, `src/placement/engine.test.ts`, `src/screens/{Placement,Growth}.tsx`, `src/seed/warmup-2026-12-01.ts`

**Interfaces:**
```ts
type PlacementItem = { id: string; courseId: string; level: number /*order along graph*/; step: QuestionStep };
type PlacementAttempt = { id: string; date: string; results: Record<string /*courseId*/, number /*0..1*/>; answers: {itemId:string; correct:boolean}[] };
class PlacementSession { constructor(items: PlacementItem[], maxItems = 22); next(): PlacementItem | null; answer(itemId: string, correct: boolean): void; result(): PlacementAttempt }
```
Algorithm: per track, binary search over that track's ordered levels (correct → move up half the remaining range; wrong → down); a track ends after 2 items at the same boundary or when its range collapses; tracks interleave; `"I don't know"` = wrong; stop at maxItems. Results: courses below frontier = 1, at frontier = 0.5, above = 0.
- Growth: radial chart — one sector per track, rings = mastery; past attempts as faded rings; "Then vs Now" toggle; seed attempt from warm-up is the first entry.
- [ ] **Step 1: Failing tests:** an always-correct simulated learner ends with all items' tracks at 1 within 22 items; always-wrong ends at 0; learner correct below level 3 in fractions puts frontier at fractions level 3; session never returns the same item twice; seed attempt marks whole-number arithmetic mastered and `fractions-2` (adding) at 0.
- [ ] **Step 2–4:** fail → implement → pass. **Step 5:** Commit `feat: adaptive placement and growth map`.

### Task 11: Content — DR intro course (full)

**Files:** `src/content/lessons/dr-intro/{dr1-meet-the-digital-root,dr2-the-nine-trick,dr3-the-table,dr4-symmetry}.ts`
- dr1: add digits, repeat; nine "disappears"; quick check of sums. dr2: adding a 9 / adding digits in any order doesn't change it; checking arithmetic with digital roots (no "casting out nines" name needed yet). dr3: build the DRTable cell by cell; spot the 9 row/column. dr4: mirror rows sum to 9; 3-6-9 band; 1-2-4-8-7-5 doubling cycle on the ModClock with `labels:'dr'`; diagonal symmetry; colored pattern view, named "Vedic square" with one neutral sentence; closing "there's a deeper reason — we'll come back to it" linking to track 11.
- [ ] Validation test passes (incl. no-jargon rule); e2e smoke completes dr3; commit `content: Meet the Digital Root course`.

### Task 12: Content — Fractions track (3 courses, ~20 lessons)

**Files:** `src/content/lessons/fractions-1/*` (what a fraction is, equal shares, numerator/denominator translation card, fractions on a number line, equivalent fractions, comparing — incl. ¾ vs ⅔ method), `fractions-2/*` (common denominators via overlay, adding/subtracting with `add-tops-bottoms` misconception everywhere relevant, mixed numbers, multiplying via AreaGrid, dividing as "how many fit"), `fractions-3/*` (decimals as tenths/hundredths, percent as "out of 100", ratios via pour/BalanceScale, proportional reasoning, story-based capstone).
- [ ] Each lesson: problem-first opener, ≥1 translation card per new notation, checkpoint at end. Validation passes; commit per course.

### Task 13: Content — Language of math + Algebra 1 opening + DR track 11 opening

**Files:** `src/content/lessons/language-1/*` (variables "3x means 3 times x", expressions vs equations, `=` as balance, order of operations), `algebra-1/*` (solve with BalanceScale, two-step equations incl. 3x+5=20, checking a solution, translating word stories), `dr-mod/*` (casting out nines named; clock arithmetic; why dr(n) matches the remainder — now introduce "mod 9" and ≡ via translation card; multiplication orbits; CircleWrap times-tables; Fibonacci DR 24-cycle; Kaprekar 6174).
- [ ] Validation passes; commit per course.

### Task 14: Review sessions, Dictionary, Puzzles

**Files:** `src/screens/{Dictionary,Puzzles}.tsx`, `src/review/ReviewSession.tsx`, `src/content/puzzles.ts`, `src/content/dictionary.ts`
- Review: pulls due cards; renders a question for that concept from the lesson bank (any question step with matching conceptId, random), grades, reschedules.
- Dictionary: lists learned translation cards (intuition ↔ formal), search box.
- Puzzles: 8+ puzzles (logic riddles, an illusion with math explanation e.g. Müller-Lyer measured on a ruler, magic square, digital-root trick "think of a number"). Same QuestionStep format.
- [ ] **Failing tests:** review session with 2 due cards shows 2 questions then summary; answering wrong reschedules to tomorrow; Dictionary search filters by term. → implement → pass → commit.

### Task 15: Settings, export/import, Firebase sync, AI layer

**Files:** `src/screens/Settings.tsx`, `src/sync/firebase.ts`, `src/ai/client.ts`, `src/ai/client.test.ts`, `src/config.ts`, `worker/ai-proxy.ts`, `worker/README.md`, `docs/SETUP.md`
- `config.ts` reads `import.meta.env.VITE_FIREBASE_*` and `VITE_AI_PROXY_URL`; features hidden when absent.
- Sync: Google sign-in; on sign-in merge (per-lesson max stepIndex/completed, union dictionary, latest-wins per review card by due date, union placements by id); write debounced to `users/{uid}/progress`.
- AI client: `askTutor({step, response, style:'visual'|'story'|'plain'}): Promise<string>` sends canonical explanation + answer; `generatePractice(templateId, n)`: templates compute answers locally, AI only rewrites wording; output discarded if numbers in text don't match template params.
- Worker: verifies Firebase ID token (Google JWKS), allowlist `ALLOWED_UID`, daily cap `DAILY_LIMIT` (KV counter), forwards to Anthropic Messages API with `ANTHROPIC_API_KEY` secret.
- [ ] **Failing tests:** sync merge function (pure) combines two states per rules; `generatePractice` rejects AI wording that alters a number; Settings export downloads JSON / import restores. → implement → pass → commit. SETUP.md walks the learner through Firebase project, hosting deploy, Worker deploy, Anthropic spend cap.

### Task 16: Polish and verification

- [ ] Full Playwright pass at 384×832 over: Today, Map, a lesson, Placement start, Growth, Dictionary, Puzzles; dark mode screenshots; reduced-motion check; no horizontal scroll assertion on every route.
- [ ] `npm run build` and Lighthouse-style PWA check (manifest, SW, offline reload of a lesson).
- [ ] Commit and push.
