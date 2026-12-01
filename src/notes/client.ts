/**
 * Moves notes between the phone and GitHub (through the Worker), and runs in-app discussions.
 * Notes always save locally first; filing is retried until it succeeds.
 */
import { aiProxyUrl, aiConfigured } from '../config';
import { getIdToken } from '../sync/firebase';
import { MAX_DISCUSS_MESSAGES, type DiscussPayload } from '../ai/prompts';
import { progressStore, type RemoteIssueUpdate } from '../store/progress';
import { newId, type Note } from './types';

export type NotesTransport = {
  file: (note: Note, since?: string) => Promise<number>;
  pull: (issues: number[]) => Promise<RemoteIssueUpdate[]>;
  discuss: (payload: DiscussPayload) => Promise<string>;
};
type Store = typeof progressStore;

const needsFiling = (n: Note) => n.issue === undefined || (n.filedAt ?? '') < n.updatedAt;

export function createNotesSync(store: Store, transport: NotesTransport) {
  let running: Promise<number> | null = null;

  const fileOutbox = () => (running ??= (async () => {
    let filed = 0;
    await Promise.resolve(); // let `running` be assigned before any synchronous exit clears it
    try {
      for (const n of Object.values(store.getState().data.notes).filter(needsFiling)) {
        const snapshot = store.getState().data.notes[n.id];
        try {
          const issue = await transport.file(snapshot, snapshot.filedAt);
          store.getState().markFiled(n.id, issue, snapshot.updatedAt);
          filed++;
        } catch {
          break; // offline or not configured: leave the rest in the outbox
        }
      }
    } finally {
      running = null;
    }
    return filed;
  })());

  async function pullUpdates() {
    const issues = Object.values(store.getState().data.notes).filter((n) => n.issue !== undefined && n.status !== 'done').map((n) => n.issue!);
    if (!issues.length) return;
    store.getState().applyRemote(await transport.pull(issues.slice(0, 50)));
  }

  /** Sends the learner's message (if any) and appends Claude's reply. */
  async function discuss(noteId: string, message: string | undefined, stepJson: string | undefined) {
    const st = store.getState();
    if (message?.trim()) st.appendNoteMsg(noteId, { id: newId(), role: 'learner', text: message.trim(), at: new Date().toISOString() });
    const n = store.getState().data.notes[noteId];
    const thread = n.thread.filter((m) => m.role !== 'builder').slice(-MAX_DISCUSS_MESSAGES).map((m) => ({ role: m.role as 'learner' | 'claude', text: m.text }));
    const reply = await transport.discuss({ note: { text: n.text, category: n.category, where: n.where.label }, step: stepJson, thread });
    store.getState().appendNoteMsg(noteId, { id: newId(), role: 'claude', text: reply, at: new Date().toISOString() });
  }

  return { fileOutbox, pullUpdates, discuss };
}

async function post<T>(path: string, body: unknown): Promise<T> {
  if (!aiConfigured()) throw new Error('The Worker isn’t set up yet.');
  const token = await getIdToken();
  if (!token) throw new Error('Sign in (Settings) first.');
  const res = await fetch(aiProxyUrl!.replace(/\/+$/, '') + path, { method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` }, body: JSON.stringify(body) });
  if (res.status === 429) throw new Error('Today’s limit is reached. Back tomorrow!');
  if (!res.ok) throw new Error((await res.json().catch(() => ({ error: '' })) as { error?: string }).error || `Request failed (${res.status})`);
  return res.json() as Promise<T>;
}

export const httpTransport: NotesTransport = {
  file: async (note, since) => (await post<{ issue: number }>('/notes/file', { note, since })).issue,
  pull: async (issues) => (await post<{ updates: RemoteIssueUpdate[] }>('/notes/pull', { issues })).updates,
  discuss: async (payload) => (await post<{ text: string }>('/', { task: 'discuss', payload })).text,
};

export const notesSync = createNotesSync(progressStore, httpTransport);

/** Background upkeep: file new/changed notes and fetch builder replies, when online and configured. */
export function startNotesSync() {
  if (!aiConfigured()) return;
  const tick = () => { if (navigator.onLine) void notesSync.fileOutbox().then(() => notesSync.pullUpdates()).catch(() => {}); };
  tick();
  window.addEventListener('online', tick);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') tick(); });
  let last = progressStore.getState().data.notes;
  progressStore.subscribe((s) => { if (s.data.notes !== last) { last = s.data.notes; setTimeout(tick, 1500); } });
}
