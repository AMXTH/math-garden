import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useProgress } from '../store/progress';
import { aiConfigured } from '../config';
import { CATEGORY_LABEL, type Note } from './types';
import { NoteSheet } from './NoteSheet';
import { notesSync } from './client';
import './notes.css';

type Filter = 'open' | 'agreed' | 'done' | 'all';

/** Markdown export of notes — the copy-and-paste fallback for a build session. */
export function notesMarkdown(notes: Note[]): string {
  return notes.map((n) => [
    `### [${CATEGORY_LABEL[n.category]}] ${n.where.label}${n.issue ? ` (#${n.issue})` : ''}`,
    `Status: ${n.status}${n.personal ? ' · personal taste' : ''}${n.margin ? ' · author’s margin' : ''} · route ${n.where.route}${n.where.stepId ? ` · step ${n.where.stepId}` : ''}`,
    '', n.text,
    ...(n.agreed ? ['', `**Agreed:** ${n.agreed}`] : []),
    ...n.thread.map((m) => `> **${m.role}:** ${m.text.replace(/\n/g, '\n> ')}`),
  ].join('\n')).join('\n\n---\n\n');
}

export default function NotesInbox() {
  const all = useProgress((s) => s.data.notes);
  const nav = useNavigate();
  const [filter, setFilter] = useState<Filter>('open');
  const [openId, setOpenId] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const notes = Object.values(all).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  const shown = notes.filter((n) => filter === 'all' || n.status === filter);
  const counts = { open: 0, agreed: 0, done: 0, all: notes.length } as Record<Filter, number>;
  for (const n of notes) counts[n.status]++;
  const unfiled = notes.filter((n) => n.issue === undefined).length;
  const opened = openId ? all[openId] : undefined;

  return (
    <main className="screen notes-inbox">
      <Link to="/more" className="icon-btn" aria-label="Back">←</Link>
      <p className="eyebrow">Developer tool</p>
      <h1 className="screen-title">Notes</h1>
      <p className="small muted">
        Ideas and fixes for the next build. {aiConfigured() ? (unfiled ? `${unfiled} waiting to file to GitHub.` : 'All filed to GitHub.') : 'They’ll file to GitHub once the Worker is set up.'}
      </p>
      <div className="chip-row" role="tablist">
        {(['open', 'agreed', 'done', 'all'] as Filter[]).map((f) => (
          <button key={f} type="button" role="tab" aria-selected={filter === f} className={`pill-btn ${filter === f ? 'on' : ''}`} onClick={() => setFilter(f)}>
            {f[0].toUpperCase() + f.slice(1)} <span className="count">{counts[f]}</span>
          </button>
        ))}
      </div>
      {shown.length === 0 ? (
        <div className="card soon-card"><p>{notes.length ? 'Nothing here.' : 'No notes yet. Tap the pencil on any screen — or in a lesson’s top bar — to leave one.'}</p></div>
      ) : (
        <ul className="note-list">
          {shown.map((n) => {
            const builder = n.thread.filter((m) => m.role === 'builder').length;
            return (
              <li key={n.id}>
                <button type="button" className="note-card" onClick={() => setOpenId(n.id)}>
                  <span className="note-meta">
                    <span className={`cat cat-${n.category}`}>{CATEGORY_LABEL[n.category]}</span>
                    {n.personal && <span className="tag">personal</span>}
                    {n.margin && <span className="tag">margin</span>}
                    <span className={`status st-${n.status}`}>{n.status}</span>
                  </span>
                  <strong className="note-where">{n.where.label}</strong>
                  <span className="note-snippet">{n.text}</span>
                  <span className="small muted">
                    {n.issue ? `#${n.issue} on GitHub` : 'Not filed yet'}
                    {n.thread.length ? ` · ${n.thread.length} message${n.thread.length > 1 ? 's' : ''}` : ''}
                    {builder ? ` · ${builder} from the builder` : ''}
                  </span>
                </button>
                <button type="button" className="link-btn go" onClick={() => nav(n.where.route)}>Go to spot →</button>
              </li>
            );
          })}
        </ul>
      )}
      <div className="row wrap">
        {aiConfigured() && <button type="button" className="btn btn-ghost btn-small" onClick={() => { void notesSync.fileOutbox().then(() => notesSync.pullUpdates()).then(() => setMsg('Synced with GitHub.'), (e) => setMsg((e as Error).message)); }}>Sync now</button>}
        <button type="button" className="btn btn-ghost btn-small" onClick={() => { void navigator.clipboard?.writeText(notesMarkdown(shown)).then(() => setMsg('Copied — paste into your build session.'), () => setMsg('Couldn’t copy on this device.')); }}>Copy notes for Claude</button>
      </div>
      {msg && <p className="small muted" role="status">{msg}</p>}
      {opened && <NoteSheet noteId={opened.id} where={opened.where} onClose={() => setOpenId(null)} />}
    </main>
  );
}
