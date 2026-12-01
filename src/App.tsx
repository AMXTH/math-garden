import { Routes, Route, useLocation } from 'react-router-dom';
import { TabBar } from './ui/components/TabBar';

function Placeholder({ title }: { title: string }) {
  return <main className="screen"><h1 className="screen-title">{title}</h1></main>;
}

export function AppRoutes() {
  const loc = useLocation();
  const immersive = loc.pathname.startsWith('/lesson/') || loc.pathname.startsWith('/placement') || loc.pathname.startsWith('/review') || loc.pathname.startsWith('/puzzle/');
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Placeholder title="Today" />} />
        <Route path="/map" element={<Placeholder title="Map" />} />
        <Route path="/growth" element={<Placeholder title="Growth" />} />
        <Route path="/more" element={<Placeholder title="More" />} />
        <Route path="*" element={<Placeholder title="Not found" />} />
      </Routes>
      {!immersive && <TabBar />}
    </div>
  );
}
