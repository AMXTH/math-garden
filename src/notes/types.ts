export type NoteCategory = 'content' | 'look' | 'bug' | 'idea';
export type NoteMsg = { id: string; role: 'learner' | 'claude' | 'builder'; text: string; at: string };
export type NoteWhere = { route: string; label: string; lessonId?: string; stepId?: string };
export type Note = {
  id: string;
  createdAt: string;
  updatedAt: string;
  where: NoteWhere;
  category: NoteCategory;
  /** Edit is a matter of the learner's own taste rather than a correction. */
  personal: boolean;
  /** Show this note beside its step in the optional "author's margin" layer. */
  margin: boolean;
  text: string;
  status: 'open' | 'agreed' | 'done';
  /** The final, agreed edit request (written after discussion). */
  agreed?: string;
  thread: NoteMsg[];
  /** GitHub issue number once filed. */
  issue?: number;
  /** updatedAt value at the moment the note was last filed. */
  filedAt?: string;
};

export const CATEGORY_LABEL: Record<NoteCategory, string> = { content: 'Content', look: 'Look & feel', bug: 'Bug', idea: 'Idea' };

export const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

/** Merges two copies of a note from different devices: newer fields win, thread messages are unioned. */
export function mergeNote(a: Note | undefined, b: Note | undefined): Note {
  if (!a) return b!;
  if (!b) return a;
  const [newer, older] = a.updatedAt >= b.updatedAt ? [a, b] : [b, a];
  const byId = new Map<string, NoteMsg>();
  for (const m of [...older.thread, ...newer.thread]) byId.set(m.id, m);
  const thread = [...byId.values()].sort((x, y) => x.at.localeCompare(y.at) || x.id.localeCompare(y.id));
  const filed = [a.filedAt, b.filedAt].filter(Boolean).sort().at(-1);
  return { ...newer, thread, issue: newer.issue ?? older.issue, ...(filed ? { filedAt: filed } : {}) };
}
