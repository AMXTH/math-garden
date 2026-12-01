import { createProgressStore } from '../store/progress';
import { createMemoryAdapter } from '../store/db';
import { createNotesSync, type NotesTransport } from './client';
import type { Note } from './types';

const note = (id: string, over: Partial<Note> = {}): Note => ({
  id, createdAt: '2026-01-02T10:00:00Z', updatedAt: '2026-01-02T10:00:00Z', where: { route: '/', label: 'Today' },
  category: 'idea', personal: false, margin: false, text: `note ${id}`, status: 'open', thread: [], ...over,
});

async function setup(t: Partial<NotesTransport> = {}) {
  const store = createProgressStore(createMemoryAdapter());
  await store.getState().hydrate();
  let next = 100;
  const transport: NotesTransport = {
    file: vi.fn(async (n: Note) => n.issue ?? next++),
    pull: vi.fn(async () => []),
    discuss: vi.fn(async () => 'Claude reply'),
    ...t,
  };
  return { store, transport, sync: createNotesSync(store, transport) };
}

test('outbox files each note once, even when triggered twice at the same time', async () => {
  const { store, transport, sync } = await setup();
  store.getState().addNote(note('a'));
  store.getState().addNote(note('b'));
  await Promise.all([sync.fileOutbox(), sync.fileOutbox()]);
  expect(transport.file).toHaveBeenCalledTimes(2);
  expect(store.getState().data.notes.a.issue).toBe(100);
  await sync.fileOutbox();
  expect(transport.file).toHaveBeenCalledTimes(2);
  store.getState().updateNote('a', { text: 'edited' });
  await sync.fileOutbox();
  expect(transport.file).toHaveBeenCalledTimes(3);
  expect(store.getState().data.notes.a.issue).toBe(100);
});

test('a failed filing stays in the outbox', async () => {
  const { store, sync } = await setup({ file: vi.fn(async () => { throw new Error('offline'); }) });
  store.getState().addNote(note('a'));
  expect(await sync.fileOutbox()).toBe(0);
  expect(store.getState().data.notes.a.issue).toBeUndefined();
});

test('pull maps builder comments into the thread and closes notes as done', async () => {
  const { store, sync } = await setup({ pull: vi.fn(async () => [{ issue: 7, state: 'closed' as const, builderComments: [{ id: '1', text: 'Done', at: '2026-01-03T00:00:00Z' }] }]) });
  store.getState().addNote(note('a', { issue: 7 }));
  store.getState().addNote(note('b'));
  await sync.pullUpdates();
  const a = store.getState().data.notes.a;
  expect(a.status).toBe('done');
  expect(a.thread.at(-1)).toMatchObject({ role: 'builder', text: 'Done' });
});

test('discuss sends at most 20 messages and appends Claude’s reply', async () => {
  const { store, transport, sync } = await setup();
  const thread = Array.from({ length: 30 }, (_, i) => ({ id: `m${i}`, role: (i % 2 ? 'claude' : 'learner') as 'claude' | 'learner', text: `t${i}`, at: `2026-01-02T10:${String(i).padStart(2, '0')}:00Z` }));
  store.getState().addNote(note('a', { thread }));
  await sync.discuss('a', 'and another thing', undefined);
  const sent = (transport.discuss as ReturnType<typeof vi.fn>).mock.calls[0][0];
  expect(sent.thread.length).toBeLessThanOrEqual(20);
  expect(sent.thread.at(-1)).toEqual({ role: 'learner', text: 'and another thing' });
  const t = store.getState().data.notes.a.thread;
  expect(t.at(-2)).toMatchObject({ role: 'learner', text: 'and another thing' });
  expect(t.at(-1)).toMatchObject({ role: 'claude', text: 'Claude reply' });
});
