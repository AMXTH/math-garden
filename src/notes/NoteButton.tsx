import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { NoteSheet } from './NoteSheet';
import { labelForRoute, setNoteLocation, useNoteLocation, usePrefs } from './location';
import './notes.css';

const Pencil = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4z" /><path d="M13.5 6.5l4 4" />
  </svg>
);

/** Pencil that opens a new note pinned to the current spot. `inline` is the lesson top-bar variant. */
export function NoteButton({ inline }: { inline?: boolean }) {
  const { showPencil } = usePrefs();
  const loc = useNoteLocation();
  const [open, setOpen] = useState(false);
  if (!showPencil) return null;
  return (
    <>
      <button type="button" className={inline ? 'icon-btn note-inline' : 'note-fab'} aria-label="Add a note about this spot" onClick={() => setOpen(true)}><Pencil /></button>
      {open && <NoteSheet where={loc.where} stepJson={loc.stepJson} onClose={() => setOpen(false)} />}
    </>
  );
}

/** Keeps the note location in step with ordinary (non-lesson) screens. */
export function RouteNoteTracker() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (pathname.startsWith('/lesson/') || pathname.startsWith('/puzzle/') || pathname.startsWith('/practice/')) return; // the player sets these
    setNoteLocation({ route: pathname, label: pathname.startsWith('/course/') ? `Course · ${pathname.split('/')[2]}` : labelForRoute(pathname) });
  }, [pathname]);
  return null;
}
