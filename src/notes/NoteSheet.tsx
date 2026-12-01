import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { progressStore, useProgress } from '../store/progress';
import { aiConfigured } from '../config';
import { MathText } from '../lesson/MathText';
import { CATEGORY_LABEL, newId, type Note, type NoteCategory, type NoteWhere } from './types';
import { notesSync } from './client';
import './notes.css';

/** Pulls the "Edit request:" paragraph out of Claude's latest reply, if it wrote one. */
export function suggestedRequest(n: Note): string {
  const last = [...n.thread].reverse().find((m) => m.role === 'claude');
  const m = last && /edit request:\s*([\s\S]+)/i.exec(last.text);
  return (m ? m[1] : n.agreed ?? n.text).trim();
}

export function NoteSheet({ noteId, where, stepJson, onClose, discussOverride }: {
  noteId?: string; where: NoteWhere; stepJson?: string; onClose: () => void;
  discussOverride?: (id: string, msg: string | undefined, step: string | undefined) => Promise<void>;
}) {
  const existing = useProgress((s) => (noteId ? s.data.notes[noteId] : undefined));
  const [id, setId] = useState<string | undefined>(noteId);
  const note = useProgress((s) => (id ? s.data.notes[id] : undefined)) ?? existing;
  const [category, setCategory] = useState<NoteCategory>(note?.category ?? 'content');
  const [text, setText] = useState(note?.text ?? '');
  const [personal, setPersonal] = useState(note?.personal ?? false);
  const [margin, setMargin] = useState(note?.margin ?? false);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [agreeing, setAgreeing] = useState(false);
  const [agreedText, setAgreedText] = useState('');
  const threadEnd = useRef<HTMLDivElement>(null);
  const loc = note?.where ?? where;
  useEffect(() => { threadEnd.current?.scrollIntoView?.({ block: 'end' }); }, [note?.thread.length]);

  const save = (): string | undefined => {
    if (!text.trim()) return undefined;
    const st = progressStore.getState();
    if (note) { st.updateNote(note.id, { category, text: text.trim(), personal, margin }); return note.id; }
    const now = new Date().toISOString();
    const n: Note = { id: newId(), createdAt: now, updatedAt: now, where: loc, category, personal, margin, text: text.trim(), status: 'open', thread: [] };
    st.addNote(n);
    setId(n.id);
    return n.id;
  };
  const discuss = async (first: boolean) => {
    const nid = save();
    if (!nid) return;
    setBusy(true); setErr(null);
    try { await (discussOverride ?? notesSync.discuss)(nid, first ? undefined : msg, stepJson); setMsg(''); }
    catch (e) { setErr((e as Error).message); }
    finally { setBusy(false); }
  };
  const canDiscuss = aiConfigured() || !!discussOverride;

  return createPortal(
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet" role="dialog" aria-label="Note" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-grip" />
        <header className="sheet-head">
          <div>
            <p className="eyebrow">{note ? `Note · ${note.status}` : 'New note'}{note?.issue ? ` · #${note.issue}` : ''}</p>
            <h2 className="sheet-title">{loc.label}</h2>
          </div>
          <button type="button" className="icon-btn" aria-label="Close note" onClick={onClose}>×</button>
        </header>

        <div className="chip-row" role="radiogroup" aria-label="Category">
          {(Object.keys(CATEGORY_LABEL) as NoteCategory[]).map((c) => (
            <button key={c} type="button" role="radio" aria-checked={category === c} className={`pill-btn ${category === c ? 'on' : ''}`} onClick={() => setCategory(c)}>{CATEGORY_LABEL[c]}</button>
          ))}
        </div>
        <textarea className="note-text" aria-label="Note text" placeholder="What would you change, add or fix here?" value={text} onChange={(e) => setText(e.target.value)} rows={4} />
        <label className="toggle"><input type="checkbox" checked={personal} onChange={(e) => setPersonal(e.target.checked)} /> Personal taste (just how I’d like it)</label>
        <label className="toggle"><input type="checkbox" checked={margin} onChange={(e) => setMargin(e.target.checked)} /> Show in my author’s margin on this step</label>

        <div className="sheet-actions">
          <button type="button" className="btn btn-primary" disabled={!text.trim()} onClick={() => { save(); onClose(); }}>Save note</button>
          {!note?.thread.length && (
            <button type="button" className="btn btn-ghost" disabled={!text.trim() || !canDiscuss || busy} onClick={() => discuss(true)}>Discuss with Claude</button>
          )}
        </div>
        {!canDiscuss && <p className="small muted">Discussion turns on once the Worker is set up (docs/SETUP.md). Your notes still save and will file to GitHub later.</p>}

        {note && note.thread.length > 0 && (
          <section className="thread" aria-label="Discussion">
            {note.thread.map((m) => (
              <div key={m.id} className={`bubble ${m.role}`}>
                <span className="who">{m.role === 'learner' ? 'You' : m.role === 'claude' ? 'Claude' : 'Builder'}</span>
                <MathText text={m.text} />
              </div>
            ))}
            {busy && <div className="bubble claude typing" aria-label="Claude is typing"><span /><span /><span /></div>}
            <div ref={threadEnd} />
          </section>
        )}
        {err && <p className="small note-err">{err}</p>}

        {note && note.thread.length > 0 && note.status !== 'done' && (
          <div className="reply-row">
            <textarea aria-label="Reply" rows={2} placeholder="Reply to Claude…" value={msg} onChange={(e) => setMsg(e.target.value)} />
            <button type="button" className="btn btn-signal" disabled={!msg.trim() || busy || !canDiscuss} onClick={() => discuss(false)}>Send</button>
          </div>
        )}

        {note && note.status !== 'done' && (
          agreeing ? (
            <div className="agree-box">
              <p className="eyebrow">Agreed edit request (what the builder will do)</p>
              <textarea aria-label="Agreed edit request" rows={4} value={agreedText} onChange={(e) => setAgreedText(e.target.value)} />
              <div className="sheet-actions">
                <button type="button" className="btn btn-primary" disabled={!agreedText.trim()} onClick={() => { progressStore.getState().updateNote(note.id, { status: 'agreed', agreed: agreedText.trim() }); setAgreeing(false); }}>Confirm</button>
                <button type="button" className="btn btn-ghost" onClick={() => setAgreeing(false)}>Cancel</button>
              </div>
            </div>
          ) : (
            <button type="button" className="link-btn" onClick={() => { setAgreedText(suggestedRequest(note)); setAgreeing(true); }}>
              {note.status === 'agreed' ? 'Edit the agreed request' : 'Mark as agreed → ready to build'}
            </button>
          )
        )}
        {note?.agreed && !agreeing && <div className="agreed-card"><span className="eyebrow">Agreed</span><MathText text={note.agreed} /></div>}
      </div>
    </div>,
    document.body,
  );
}
