# Building Math Garden — session checklist

For whoever builds the next round (usually Claude in a coding session).

## 1. Read the learner's notes first
Notes from the app arrive as GitHub issues labeled `app-note`:

```bash
gh api 'repos/AMXTH/math-garden/issues?labels=app-note&state=open&per_page=100' \
  --jq '.[] | "#\(.number) [\(.labels | map(.name) | join(","))] \(.title)"'
```

- Labels: `cat:content|look|bug|idea`, `personal` (the learner's own taste — honor it), `margin` (show in the author's margin), `agreed` (discussed and ready — the body has an **Agreed edit request**).
- Each issue body links the exact spot (lesson and step id). Comments from the learner and the in-app Claude carry an `<!-- math-garden-app -->` marker.
- Read the whole thread before acting. If something is unclear, ask the learner in the session rather than guessing.

## 2. Close the loop
When a note is handled, reply on the issue **without** the app marker (that's how the app recognizes a builder reply), then close it:

```bash
gh api repos/AMXTH/math-garden/issues/<n>/comments -f body='Done — <what changed, where>.'
gh api -X PATCH repos/AMXTH/math-garden/issues/<n> -f state=closed
```

The app pulls the reply into the note's thread and marks the note done.

## 3. Ground rules for content
- Every digital-root claim carries a level: `claim: 'proven' | 'pattern' | 'open'`. Interpretive ideas belong in the author's margin (notes the learner marks "show in margin"), never in proven content.
- No "mod" vocabulary in `dr-intro`.
- `npx vitest run` validates every lesson (answers, hints, widgets, art, vocabulary). `npx playwright test --trace off` sweeps every route at phone size.
- Pushing to `main` runs the tests and deploys to https://math-garden-772bc.web.app.
