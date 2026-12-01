// @vitest-environment node
import { issueTitle, issueLabels, issueBody, fileNote, pullIssue, GitHub, APP_MARKER, type AppNote } from './github';

const note = (over: Partial<AppNote> = {}): AppNote => ({
  id: 'n1', updatedAt: '2026-12-02T10:05:00Z', category: 'content', personal: true, margin: false,
  text: 'Go deeper on 495: show the center 9 and the reflection pairs on either side of it, every time.',
  status: 'agreed', agreed: 'Add a step proving 99k = (k−1) 9 (10−k).',
  where: { route: '/lesson/dp3-kaprekar', label: 'The Kaprekar Constant · step 9', lessonId: 'dp3-kaprekar', stepId: 's9' },
  thread: [
    { id: 'm1', role: 'learner', text: 'thoughts?', at: '2026-12-02T10:01:00Z' },
    { id: 'm2', role: 'claude', text: 'It is provable.', at: '2026-12-02T10:02:00Z' },
  ], ...over,
});

test('issue formatting', () => {
  const t = issueTitle(note());
  expect(t.length).toBeLessThanOrEqual(80);
  expect(t.startsWith('[content] The Kaprekar Constant · step 9')).toBe(true);
  expect(issueLabels(note())).toEqual(['app-note', 'cat:content', 'personal', 'agreed']);
  const b = issueBody(note(), 'https://x.web.app');
  expect(b).toContain('https://x.web.app/lesson/dp3-kaprekar');
  expect(b).toContain('Agreed edit request');
  expect(b).toContain(APP_MARKER);
});

function fakeFetch() {
  const calls: { method: string; url: string; body?: unknown }[] = [];
  const f = (async (url: string, init: RequestInit) => {
    const body = init.body ? JSON.parse(String(init.body)) : undefined;
    calls.push({ method: init.method!, url, body });
    if (url.endsWith('/issues') && init.method === 'POST') return new Response(JSON.stringify({ number: 12 }));
    if (/\/issues\/\d+$/.test(url) && init.method === 'PATCH') return new Response(JSON.stringify({ number: 12 }));
    if (url.includes('/comments') && init.method === 'POST') return new Response(JSON.stringify({ id: 1 }));
    if (/\/issues\/\d+$/.test(url)) return new Response(JSON.stringify({ state: 'closed' }));
    return new Response(JSON.stringify([
      { id: 5, body: `**Learner:**\n\nthoughts?\n\n${APP_MARKER}`, created_at: '2026-12-02T10:01:00Z' },
      { id: 6, body: 'Done — added the proof as step 3.', created_at: '2026-12-03T09:00:00Z' },
    ]));
  }) as unknown as typeof fetch;
  return { f, calls };
}

test('first filing creates the issue and posts the whole thread; refiling posts only new messages', async () => {
  const { f, calls } = fakeFetch();
  const gh = new GitHub('tok', 'AMXTH/math-garden', f);
  expect(await fileNote(gh, note(), undefined, 'https://x')).toBe(12);
  expect(calls.filter((c) => c.url.endsWith('/comments') && c.method === 'POST')).toHaveLength(2);
  calls.length = 0;
  const later = note({ issue: 12, thread: [...note().thread, { id: 'm3', role: 'learner', text: 'more', at: '2026-12-02T11:00:00Z' }] });
  await fileNote(gh, later, '2026-12-02T10:05:00Z', 'https://x');
  expect(calls[0].method).toBe('PATCH');
  expect(calls.filter((c) => c.url.endsWith('/comments') && c.method === 'POST')).toHaveLength(1);
});

test('pull returns state and only builder comments', async () => {
  const { f } = fakeFetch();
  const r = await pullIssue(new GitHub('tok', 'AMXTH/math-garden', f), 12);
  expect(r.state).toBe('closed');
  expect(r.builderComments).toEqual([{ id: '6', text: 'Done — added the proof as step 3.', at: '2026-12-03T09:00:00Z' }]);
});
