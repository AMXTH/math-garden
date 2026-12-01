import { render, screen, fireEvent, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { NoteButton } from './NoteButton';
import { NoteSheet, suggestedRequest } from './NoteSheet';
import NotesInbox from './NotesInbox';
import { setNoteLocation, setPref } from './location';
import { progressStore, emptyData } from '../store/progress';
import { LessonPlayer } from '../lesson/LessonPlayer';
import type { Lesson } from '../content/types';
import type { Note } from './types';

beforeEach(() => { progressStore.getState().replaceData(emptyData()); setPref('showPencil', true); setPref('showMargin', false); });

const mk = (id: string, status: Note['status'], over: Partial<Note> = {}): Note => ({
  id, createdAt: '2026-01-01T00:00:00Z', updatedAt: `2026-01-0${id.length}T00:00:00Z`, where: { route: '/map', label: `Spot ${id}` },
  category: 'idea', personal: false, margin: false, text: `text ${id}`, status, thread: [], ...over,
});

test('pencil opens a sheet pinned to the current spot, and Save stores the note', () => {
  act(() => setNoteLocation({ route: '/lesson/x', label: 'Pieces of a Whole · step 4', lessonId: 'x', stepId: 's4' }));
  render(<MemoryRouter><NoteButton /></MemoryRouter>);
  fireEvent.click(screen.getByRole('button', { name: 'Add a note about this spot' }));
  expect(screen.getByRole('heading', { name: 'Pieces of a Whole · step 4' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('radio', { name: 'Bug' }));
  fireEvent.change(screen.getByLabelText('Note text'), { target: { value: 'Tapping one slice fills the whole pie' } });
  fireEvent.click(screen.getByRole('button', { name: 'Save note' }));
  const notes = Object.values(progressStore.getState().data.notes);
  expect(notes).toHaveLength(1);
  expect(notes[0]).toMatchObject({ category: 'bug', status: 'open', where: { stepId: 's4' }, text: 'Tapping one slice fills the whole pie' });
});

test('pencil hidden when turned off', () => {
  setPref('showPencil', false);
  render(<MemoryRouter><NoteButton /></MemoryRouter>);
  expect(screen.queryByRole('button', { name: 'Add a note about this spot' })).toBeNull();
});

test('discussion: reply appears and agreeing captures the edit request', async () => {
  const discuss = vi.fn(async (id: string) => {
    progressStore.getState().appendNoteMsg(id, { id: 'c1', role: 'claude', text: 'Good idea.\n\nEdit request: Add a step proving 99k = (k−1) 9 (10−k).', at: '2026-01-05T00:00:00Z' });
  });
  render(<MemoryRouter><NoteSheet where={{ route: '/x', label: 'Kaprekar · step 2' }} onClose={() => {}} discussOverride={discuss} /></MemoryRouter>);
  fireEvent.change(screen.getByLabelText('Note text'), { target: { value: 'Show the center 9' } });
  await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Discuss with Claude' })); });
  expect(screen.getByText(/Good idea/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /Mark as agreed/ }));
  expect((screen.getByLabelText('Agreed edit request') as HTMLTextAreaElement).value).toMatch(/^Add a step proving/);
  fireEvent.click(screen.getByRole('button', { name: 'Confirm' }));
  const n = Object.values(progressStore.getState().data.notes)[0];
  expect(n.status).toBe('agreed');
  expect(n.agreed).toMatch(/^Add a step proving/);
});

test('suggestedRequest falls back to the note text', () => {
  expect(suggestedRequest(mk('a', 'open'))).toBe('text a');
});

test('inbox filters by status', () => {
  const d = emptyData();
  d.notes = { a: mk('a', 'open'), bb: mk('bb', 'agreed'), ccc: mk('ccc', 'done', { issue: 4 }) };
  progressStore.getState().replaceData(d);
  render(<MemoryRouter><NotesInbox /></MemoryRouter>);
  expect(screen.getByText('text a')).toBeInTheDocument();
  expect(screen.queryByText('text bb')).toBeNull();
  fireEvent.click(screen.getByRole('tab', { name: /Done/ }));
  expect(screen.getByText('text ccc')).toBeInTheDocument();
  expect(screen.getByText(/#4 on GitHub/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('tab', { name: /All/ }));
  expect(screen.getAllByRole('button', { name: /Spot/ })).toHaveLength(3);
});

test('author’s margin shows on its own step only when switched on', () => {
  const lesson: Lesson = { id: 'L', courseId: 'c', title: 'T', blurb: '', steps: [{ kind: 'story', id: 's1', body: 'one' }, { kind: 'story', id: 's2', body: 'two' }] };
  const d = emptyData();
  d.notes = { m: mk('m', 'open', { margin: true, text: 'Zero is the signature of balance.', where: { route: '/lesson/L', label: 'T', lessonId: 'L', stepId: 's1' } }) };
  progressStore.getState().replaceData(d);
  const { unmount } = render(<MemoryRouter><LessonPlayer lesson={lesson} onStepComplete={() => {}} onFinish={() => {}} onExit={() => {}} /></MemoryRouter>);
  expect(screen.queryByText('Zero is the signature of balance.')).toBeNull();
  unmount();
  setPref('showMargin', true);
  render(<MemoryRouter><LessonPlayer lesson={lesson} onStepComplete={() => {}} onFinish={() => {}} onExit={() => {}} /></MemoryRouter>);
  expect(screen.getByText('Zero is the signature of balance.')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
  expect(screen.queryByText('Zero is the signature of balance.')).toBeNull();
});
