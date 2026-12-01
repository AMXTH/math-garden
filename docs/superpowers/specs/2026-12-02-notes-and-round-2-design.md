# Math Garden — Round 2 Design: Notes & Discussion, Kaprekar Deep Dive, Fixes

Date: 2026-12-02 · Builds on `2026-12-01-math-garden-design.md`

## 1. Why

The learner is now using the app on their phone and wants to shape it while learning:
- Quick notes pinned to the exact spot they're about (for the next build session).
- A way to talk an idea through with Claude *before* it becomes an edit. Some edits are personal taste, especially in the digital-root material.

They shared a research handoff ("Rest and Motion") showing how they think. The app's digital-roots track should reflect that research rigorously, and leave room for their interpretive voice, clearly labeled.

## 2. Scope of this round

1. **Notes & discussion tool** (developer tool, in-app).
2. **Pie fix:** tapping a slice toggles that slice only (today it fills up to the tapped slice).
3. **Claim labels** on digital-root content: *Proven* · *Pattern* (holds for every case checked, no proof yet) · *Open question*.
4. **Author's margin:** an optional layer, off by default, for the learner's interpretive notes beside the math. It starts empty; the learner fills it via notes.
5. **New course "Kaprekar's Attractors"** (track: Digital Roots & Modular Arithmetic):
   - Every width must loop (finite states → a cycle).
   - The 2-digit 5-cycle: 9k = (k−1)(10−k), every reflection pair once.
   - The 3-digit center 9: 99k = (k−1) 9 (10−k).
   - The 4-digit formula 999(a−d) + 90(b−c); 6174 + 3825 = 9999.
   - Why every attractor has digital root 9.
   - An explorer widget (pick width + start, watch the orbit).
   - An attractor atlas for widths 2–15 (verified by computation 2026-12-02), with open questions marked as open.
6. **New course "Reflections"** (same track):
   - The reflected multiplication table and its reason (9 − n ≡ −n mod 9).
   - Other bases (pairs sum to b − 1).
   - Halving as doubling backwards.
   - Primes avoid 3, 6, 9.
   - Fibonacci's 24-cycle on a 24-point circle.
7. **Handoff-inspired lessons in existing courses:**
   - *Language of Math:* "Symbol vs concept" (numeral vs number; 0.999… = 1).
   - *Negative Numbers* (newly planted): zero as balance; opposites sum to zero at any size.
8. **Continue the curriculum:** plant the next courses in map order (Place Value & Operations, Negative Numbers, Powers), as far as the session allows.

Non-goals: a real-time link to a coding session (not technically possible), and letting the in-app Claude edit code.

## 3. Notes & discussion: design

**Capture.**
- A small pencil button on every screen. In lessons it sits in the top bar and knows the exact lesson and step.
- The sheet offers a category (Content · Look & feel · Bug · Idea), a "Personal taste" toggle, the note text, and buttons for **Save** and **Discuss with Claude**.

**Discuss.**
- A chat thread on the note, answered by Claude through the Worker.
- Claude is briefed with:
  - a project brief (the design, the three levels of claim, the handoff's guardrails, the learner's style);
  - the content of the step the note is pinned to;
  - the thread so far.
- Its job is to talk the idea through, push back where needed, and help turn the note into a clear edit request.
- **Mark as agreed** stores the final request on the note.

**Inbox.** Under More → Notes: filters (Open · Agreed · Done), a jump-to-location link on each note, and replies from the builder.

**Transport (approach B).**
- Notes live in the progress store and sync through Firestore like everything else.
- When the Worker is configured, each note is filed as a **GitHub issue** on AMXTH/math-garden (label `app-note`, plus a category label and `personal`/`agreed` labels), and its discussion is mirrored as issue comments.
- At the start of each build session, the builder reads open `app-note` issues. On finishing one, the builder comments and closes it.
- The app pulls issue state and builder comments back into the inbox.
- Without the Worker, notes still save and sync, and they file once it's connected (an outbox of unfiled notes).

**Worker additions.**
- Endpoints:
  - `POST /discuss` builds the prompt server-side, accepts at most 20 thread messages, and counts toward the daily cap.
  - `POST /notes/file` creates or updates an issue.
  - `POST /notes/pull` returns the state and comments for given issue numbers.
- New secret `GITHUB_TOKEN`: fine-grained, *Issues: read & write* on math-garden only.
- New variable `GITHUB_REPO`.
- Same sign-in check and allowlist as the tutor.

**Approaches considered.**
- **A. Copy-and-paste export.** No setup, but a manual step every session. *Kept as a fallback button.*
- **B. GitHub issues via the Worker.** *Chosen by the learner.*

## 4. Constraints

- Everything from round 1 still holds: mobile-first, offline, never-wrong math, no unverified AI content shown as fact.
- The in-app Claude never presents an interpretive claim as proven; claim levels apply in discussion too.
- The GitHub token lives only in the Worker.

## 5. Left to the builder

- Exact UI layout of the note sheet and inbox.
- Wording of the project brief.
- Lesson step counts.
- Which further courses get planted after Negative Numbers, in map order.
