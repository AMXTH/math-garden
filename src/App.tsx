import { Routes, Route, useLocation } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { TabBar } from './ui/components/TabBar';

const WidgetGallery = lazy(() => import('./dev/WidgetGallery'));
const ArtGallery = lazy(() => import('./dev/ArtGallery'));
import LessonScreen from './screens/LessonScreen';
import CourseScreen from './screens/CourseScreen';
import MapScreen from './screens/MapScreen';
import Today from './screens/Today';
import More from './screens/More';
import Growth from './screens/Growth';
import Placement from './screens/Placement';
import SessionScreen from './screens/SessionScreen';
import Dictionary from './screens/Dictionary';
import Puzzles, { PuzzleScreen } from './screens/Puzzles';
import Settings from './screens/Settings';
import Practice from './screens/Practice';
import NotesInbox from './notes/NotesInbox';
import { NoteButton, RouteNoteTracker } from './notes/NoteButton';

function Placeholder({ title }: { title: string }) {
  return <main className="screen"><h1 className="screen-title">{title}</h1></main>;
}

export function AppRoutes() {
  const loc = useLocation();
  const immersive = loc.pathname.startsWith('/lesson/') || loc.pathname.startsWith('/placement') || loc.pathname.startsWith('/session') || loc.pathname.startsWith('/puzzle/') || loc.pathname.startsWith('/practice/');
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Today />} />
        <Route path="/map" element={<MapScreen />} />
        <Route path="/growth" element={<Growth />} />
        <Route path="/placement" element={<Placement />} />
        <Route path="/session/:size" element={<SessionScreen />} />
        <Route path="/dictionary" element={<Dictionary />} />
        <Route path="/puzzles" element={<Puzzles />} />
        <Route path="/puzzle/:id" element={<PuzzleScreen />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/practice/:templateId" element={<Practice />} />
        <Route path="/notes" element={<NotesInbox />} />
        <Route path="/more" element={<More />} />
        <Route path="/lesson/:lessonId" element={<LessonScreen />} />
        <Route path="/course/:courseId" element={<CourseScreen />} />
        <Route path="/dev/art" element={<Suspense fallback={null}><ArtGallery /></Suspense>} />
        <Route path="/dev/widgets" element={<Suspense fallback={null}><WidgetGallery /></Suspense>} />
        <Route path="*" element={<Placeholder title="Not found" />} />
      </Routes>
      <RouteNoteTracker />
      {!immersive && <TabBar />}
      {!immersive && <NoteButton />}
    </div>
  );
}
