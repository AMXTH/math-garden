# Math Garden — Design

*Working title. Personal, Brilliant-inspired interactive math app for one learner on Android.*
Date: 2026-12-01

---

## 1. Intent and the why

The learner wants to get past a "language barrier" between math as they intuitively understand it and math as it is written and taught in academic (Western) settings. Concrete aims:

- Read and understand physics more deeply.
- Understand advanced mathematics on its own terms, up to collegiate level (calculus is a stated priority; also number theory, algebra, geometry, trig).
- Apply that rigor to their own digital-root research (3-6-9 is one part of it). The app teaches digital roots **rigorously** (modular arithmetic → number theory → group theory). Interpretation is the learner's own business and is out of scope.

They used Brilliant before, liked it, and it worked. We reproduce Brilliant's *function* — learn by doing, problem-first, interactive, playful — as our own product with our own look and content. No Brilliant names, art, copy, or lesson content is reused.

## 2. Learner profile

- Adult. Disengaged from math around grades 3–4, at fractions. Curious again for ~10 years.
- Learns best: **visual and kinesthetic** first, **story** second, plain explanation as fallback.
- Session length: 20–30 min typical; shorter options needed.
- Device: Samsung Galaxy A16 (Android, Chrome). Single user. Progress must persist across devices/reinstalls. May be developed further later.
- Prefers calm and private; no leagues. Open to optional challenges: puzzles, games, riddles, optical illusions.

**Warm-up placement (done in chat, 2026-12-01):**

| Item | Result | Reading |
|---|---|---|
| 47+38, 9×7, 132÷4 | correct | Whole-number arithmetic solid |
| ¾ vs ⅔ | correct, guessed | No method for comparing fractions |
| ½+⅓ | "2/5" | Classic add-tops-and-bottoms misconception |
| 25% of 80 | correct | Percent intuition fine |
| 3x+5=20 | reasoned 20−5=15, then "what's 3x?" | Reasoning present; **notation is the barrier** |
| digital root of 4738+9 | correct, "9 is interchangeable with 0" | Strong mod-9 intuition |

Start point: fractions, with the notation/"translation" layer from day one. The learner needs **all** of it (exponents, roots, Algebra 1–3, geometry, trig, calculus, number theory…), so the map spans the whole range and placement lets them skip what they know.

## 3. Goals, non-goals, anti-goals

**Goals**
- Brilliant-level depth in *how* it teaches: interactive widgets, problem-first lessons, immediate interactive feedback.
- A non-linear map from fractions through calculus and beyond.
- A retakeable adaptive placement test that feeds a visual "look how much you've grown" growth map.
- A translation layer that explicitly bridges intuition ↔ formal notation, collected into a personal dictionary.
- A rigorous digital-roots track.
- Real spaced review (Brilliant does not appear to have this).
- Persistent, synced progress; works offline.
- Hybrid content: hand-written core + AI-generated extra practice + AI hint tutor.

**Non-goals (for now)**
- Multiple users, social features, leagues, teachers/classrooms. Nothing should be hard-wired to a single learner, though; the app may one day be opened to others. In particular, personal data such as the warm-up results is seed data, kept apart from the content.
- Play Store publication (possible later via a wrapper).
- iOS-specific work.
- Numerological or interpretive content.

**Anti-goals (failure even if it "works")**
- Feels like a textbook or worksheet: walls of text, explanation before the problem.
- Decoration that does not teach ("seductive details"). Every illustration must carry meaning.
- Wrong math shown to the learner, especially from AI. Unverified AI content must never be presented as fact.
- Condescending tone, or a childish look. The learner is an adult starting from elementary content.
- Lost progress.
- Gamification that pressures or shames (e.g. guilt over a broken streak).

## 4. Teaching method

Based on Brilliant's public description of its method, plus learning research:

1. **Problem first.** Each lesson opens with something to do, not something to read. The rule is discovered before it is named.
2. **Simplest case first, then build.** Small steps of increasing complexity.
3. **Immediate, interactive feedback.** A wrong answer opens an explanation that is itself interactive ("drag this and watch"). Specific misconceptions get targeted feedback (e.g. ½+⅓→2/5 gets a widget that shows why the pieces are different sizes).
4. **Productive struggle.** Hints come in tiers (nudge → stronger hint → worked step) so the learner can stay in the struggle as long as they choose.
5. **Translation cards.** At the moment a formal notation is introduced, a card pairs *what you already sense* with *how mathematicians write it* (e.g. "three of some unknown amount" ↔ `3x`). Each card is saved to a personal **Dictionary**.
6. **Story frames.** Tracks and lessons get a light narrative thread (a situation, a puzzle, a historical moment) to carry motivation. No people in illustrations.
7. **Multiple representations.** The same idea shown as an area, a number line, a symbol, and a story.
8. **Spaced review.** Concepts mastered in lessons come back as short review items on an expanding schedule.
9. **Emotional design, with discipline.** Warm colors and round shapes (supported by "emotional design" research, Um/Plass et al. 2012–2014), but no decoration that does not explain (Harp & Mayer 1998; Mayer's coherence, signaling, and contiguity principles).

## 5. Product structure

### 5.1 Content hierarchy

**Map → Track → Course → Lesson → Step**

- **Map:** the whole territory, non-linear, with prerequisite links.
- **Track:** a region of the map, e.g. "Fractions & Ratios", "Digital Roots & Modular Arithmetic", "Calculus".
- **Course:** a coherent unit of about 6–12 lessons.
- **Lesson:** about 8–15 steps. At ~1–2 min per step, that is ~10–20 min, matching a 20–30 min session that also includes review.
- **Step types:**
  - Explore: free play with a widget, with a prompt.
  - Question: multiple choice, numeric entry, fraction entry, drag-to-place, slider-to-target, ordering, tap regions on a widget, simple expression entry.
  - Explanation card.
  - Translation card.
  - Story frame.
  - Checkpoint: a short mixed recall set at the end.

### 5.2 Curriculum map (full scope; depth is delivered over multiple build sessions)

1. **Foundations of number:** place value, operations as models, order of operations, negative numbers, plus a short **Meet the Digital Root** course:
   - The concept, in plain language: add the digits, repeat until one digit remains. No "mod 9" jargon yet.
   - The digital-root multiplication table: a 9×9 grid built interactively, cell by cell.
   - The symmetries it holds, shown visually:
     - rows n and 9−n mirror each other and sum to 9
     - the 9 row and column are constant
     - the 3-6-9 band and the 1-2-4-8-7-5 cycle
     - the grid's mirror symmetry along its diagonals
     - the same table colored as a pattern. This is the traditional "Vedic square"; it is named as such, but no Vedic teaching is included.
   - It ends with "there's a deeper reason; we'll come back to it" and a link to track 11.

   Rationale (learner's): digital roots are fundamental and too often overlooked. An early, gentle introduction matters especially if the app is ever opened to other learners.
2. **Fractions, ratios and proportions** *(start here)*: what a fraction is, equivalence, comparing, adding with unlike denominators, multiplying, dividing, mixed numbers, decimals, percent, ratios, proportional reasoning.
3. **The language of math** (threaded through everything, plus its own short course): variables, expressions, equations, `=` as balance, functions as machines, set notation, Σ notation, ∀/∃, what a proof is.
4. **Exponents and roots:** powers, rules of exponents, square and cube roots, scientific notation, irrational numbers.
5. **Algebra 1:** linear equations, inequalities, slope, graphing, systems.
6. **Algebra 2:** quadratics, polynomials, factoring, rational expressions, exponential and logarithmic functions.
7. **Precalculus ("Algebra 3"):** functions in depth, transformations, sequences and series, complex numbers, vectors intro.
8. **Geometry:** shapes, angles, area, volume, similarity, Pythagoras, circles and π, coordinate geometry, proofs.
9. **Trigonometry:** the unit circle (circles feature heavily in the visual language), sine and cosine as motion, identities, waves.
10. **Calculus** *(flagship)*: limits as zooming, derivatives as rate and slope, integrals as accumulation, the Fundamental Theorem, applications to motion (a bridge to physics), series.
11. **Digital roots and modular arithmetic** (the return, now rigorous):
    - casting out nines; why `dr(n) ≡ n (mod 9)`
    - mod-n clocks; multiplication tables mod 9, with the 3-6-9 and 1-2-4-8-7-5 cycles as *orbits*
    - **wrapping sequences evenly around circles**: multiplication circles, and star polygons from k·i mod n
    - **digital roots of Fibonacci**, including the 24-step repeat (Pisano period mod 9)
    - powers and squares mod 9
    - **Kaprekar's constants**: 6174 and 495, and the digital-root behavior of the routine
    - divisibility rules
    - Fermat's little theorem
    - groups: Z/9Z, units mod 9, cyclic groups
    - modular arithmetic in other bases (the "digital root" for base b is mod b−1)

    This track explores patterns freely but proves each one.
12. **Number theory:** primes, GCD and LCM, Euclid's algorithm, the Fundamental Theorem of Arithmetic, congruences, Euler's totient.
13. **Logic and proof:** propositions, implication, induction, contradiction.
14. **Beyond (later):** linear algebra, probability and statistics, differential equations, math for physics (vectors, calculus in motion).

Each course declares its prerequisites. The map shows what is unlocked, but the learner may enter anywhere ("soft locks": a warning, not a wall).

### 5.3 Placement test and growth map

- **Adaptive** placement of ~15–25 items. It walks the prerequisite graph: correct → probe further along; wrong → probe earlier. It stops when the frontier is located for each track.
- **Retakeable** at any time. Every attempt is stored with a timestamp.
- **Growth map:** concentric/radial visualization (ref_02 circles). Each track is a sector; filled rings show mastery level. Past attempts are shown as faded rings underneath. "Then vs now" comparison view.
- Mastery also updates continuously from lessons and reviews, not only from tests.
- The 2026-12-01 chat warm-up is seeded as the first data point.

### 5.4 Daily experience

- **Home ("Today"):** continue the current lesson, review queue count, optional daily puzzle.
- **Session sizes:**
  - Quick, ~3 min: review items only.
  - Standard, ~10–15 min: one lesson.
  - Full, ~25–30 min: review, lesson, puzzle.
- **Streak:** gentle. "Days learned this week" rather than a fragile chain. No guilt messaging.
- **Puzzle corner:** optional riddles, logic puzzles, optical illusions with a math explanation.
- **Dictionary:** all collected translation cards, searchable.
- **Progress:** growth map, history.

### 5.5 Widget library (core of the build)

Reusable, touch-first, SVG/canvas interactive components. Lessons configure them via props. Initial set:

- **Fraction bars and circles:** cut into n parts, shade, drag to compare, overlay to find common denominators.
- **Number line:** place points, zoom (needed later for limits), jumps for operations.
- **Area model / grid:** multiplication, fraction multiplication, distributive law, completing the square.
- **Balance scale:** equations as balance; apply the same operation to both sides.
- **Function machine:** input → rule → output.
- **Mod clock:** n positions; walk, add, multiply; the digital-root wheel for n=9 with orbit drawing.
- **Coordinate plane:** drag points and lines, slope triangle.
- **Unit circle:** angle drag, with sine and cosine traced as waves.
- **Zoom-to-tangent / accumulation:** calculus widgets.
- **Pour / container:** ratios, percent.

Every widget must work with one thumb on a ~384px-wide viewport, and must have a non-drag accessible alternative (tap or step controls).

### 5.6 AI layer (hybrid)

- **Tutor hints:** on any step, "I'm stuck" escalates the hint tier. Hint tiers are hand-written for core lessons. Beyond the tiers, or for "explain differently (visual / story / plain)", the app asks Claude with the step context, the learner's answer, and the canonical solution, so the AI explains a known answer rather than solving it fresh.
- **Extra practice:** for a mastered concept, generate fresh problems from **parameterized templates** where code computes the answer. The AI may only supply wording and a story wrapper. Free-form AI problems are allowed only when they carry a machine-checkable answer that the app verifies (e.g. via a math evaluator) before showing.
- **Access:** calls go through a small proxy so the API key is not shipped in the app. A Cloudflare Worker (free, no card) is recommended. The endpoint is configurable.
- **Proxy protection:** the proxy accepts only requests carrying a valid Firebase ID token for the learner's own Google account (an allowlist of one), and enforces a daily request cap. The learner should also set a monthly spend limit in the Anthropic console. AI features therefore require sign-in, so they come online after Firebase. *(Builder's call.)*
- **Offline:** AI features degrade gracefully. Hand-written content works fully offline.
- **Models:** a current Claude model for the tutor (e.g. `claude-sonnet-5-5`) and a cheaper one for practice wording (e.g. `claude-haiku-5-5`). Configurable.

## 6. Visual design

- **References:** `docs/references/ref_01-playful-cards.jpg`, `ref_02-bold-circles.jpg`, `ref_03-flat-illustrations.jpg`.
- **Character:** bold and round and warm, but grown-up. Influences: ref_02 (big circles, bold numerals, strong color blocks, Swiss grid), ref_01 (playful cards, a friendly serif headline), ref_03 (flat geometric object illustrations, limited palette, white cards).
- **Palette (proposal):**
  - warm off-white paper
  - near-black ink
  - signal red-orange (primary)
  - cobalt blue (secondary)
  - a soft accent set for track colors (sage, butter, lilac)
  - a dark theme
- **Type (proposal):** a characterful serif for display headings; a clean grotesk for UI and body; tabular numerals for math. Math notation is rendered with KaTeX.
- **Illustrations:** hand-authored SVG in the ref_03 style: objects only, never people. Used on explanation cards and track covers. Each must depict the concept.
- **Motion:** purposeful (show transformations), and respects reduced motion.
- **Cards:** explanation cards modeled on the spirit of ref_03's clean bordered cards: a big illustration, a short title, a progress bar.

## 7. Technical approach

### 7.1 Approaches considered

- **Chosen: installable web app (PWA).** Installs from Chrome on the Galaxy, full-screen and offline. It can be fully built and browser-tested in the build environment, updates without reinstalling, and can be wrapped for the Play Store later (Capacitor/TWA).
- **Rejected: native Android (React Native / Flutter).** It cannot be device-tested from the build environment, and every update means a rebuild and reinstall.
- **Rejected: pure on-device, no backend.** Progress would not survive a lost or changed phone.

### 7.2 Stack

- React + TypeScript + Vite. PWA via a service worker (vite-plugin-pwa). Client-side routing.
- Widgets in SVG (React-rendered), with canvas where performance needs it. Pointer events for touch.
- KaTeX for notation.
- **Persistence:**
  - Local-first store (IndexedDB) is the source of truth on the device.
  - Firebase Auth (Google sign-in) plus Firestore syncs progress when configured.
  - The app is fully usable before Firebase is set up; data migrates up on first sign-in.
  - Export/import of a JSON backup as a fallback.
- **Hosting:** Firebase Hosting (free Spark plan, same project as sync) is the app's one permanent address from the first phone install. IndexedDB data is tied to a site's address, so the learner never installs from a temporary preview address. If that ever happens anyway, JSON export/import is the migration path. Until the Firebase project exists, the app is built and tested in the build environment only. The GitHub repo is private (AMXTH/math-garden). *(Builder's call.)*
- **Content as code:** lessons are typed TypeScript data modules (steps, widget configs, answers, hints, misconception feedback). Build-time validation: every question has a checkable answer, and every referenced widget exists.

### 7.3 Spaced review

A simple scheduler: each "concept card" has an interval that grows on success (e.g. 1 → 3 → 7 → 16 → 35 days) and resets partly on failure. Review items come from the lesson's question bank or from the parameterized templates. (FSRS can replace this later.)

### 7.4 Quality

- Unit tests for answer checkers, the fraction and modular math utilities, the scheduler, and the placement algorithm.
- Content validation tests over all lessons.
- Playwright tests at a Galaxy A16-like viewport (~384×832 CSS px) for key widgets and flows, with screenshots reviewed during the build.

## 8. Scope of the first build session

**Thin slice first, then depth** *(builder's call)*:
- Get a usable end-to-end app early: shell, lesson engine, 2–3 widgets, and the first fractions lessons playable on a phone-sized screen.
- Then deepen along the list below.
- Never let infrastructure consume the session without lessons to show for it.

"Fractions track (full)" means about 3 courses and ~20 lessons:
- What a fraction is / equivalence / comparing
- Adding & subtracting / multiplying & dividing
- Decimals, percent & ratio

The builder goes as far as possible, in this priority order:

1. App shell, design system, navigation, PWA install, local persistence.
2. Lesson engine (all step types, feedback, hint tiers) and the content validation tooling.
3. Core widgets: fraction bars/circles, number line, area grid, balance scale, mod clock, function machine.
4. Placement test (adaptive) and growth map, seeded with the warm-up results.
5. Content, deep and polished:
   - "Meet the Digital Root" intro course (full)
   - Fractions track (full)
   - Language-of-math course (first lessons)
   - Digital-roots track (through mod-9 arithmetic and orbits)
   - Algebra 1 opening (equations as balance)
6. Spaced review, Dictionary, Today screen, session sizes.
7. Full curriculum map with every track and course stubbed (title, description, prerequisites) and marked "coming soon".
8. AI layer wired behind config (proxy code included); Firebase sync wired behind config.
9. Puzzle corner with a handful of puzzles.

Later sessions fill the remaining tracks.

## 9. Left to the builder

- Exact palette values, fonts (within the direction above), app name, icon.
- Exact step counts per lesson; lesson sequencing within courses.
- Placement item bank and stopping rules.
- Proxy implementation details; Firebase data schema.
- Which widgets use canvas vs SVG.

## 10. Needs from the learner (later)

- A GitHub repository connected to this session (pending).
- A Firebase project (for sync and hosting) — walkthrough provided.
- An Anthropic API key, placed in the proxy, never in the app.
