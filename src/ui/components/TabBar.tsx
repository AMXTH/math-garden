import { NavLink } from 'react-router-dom';

const I = {
  today: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" strokeLinecap="round"/></svg>,
  map: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="7" cy="7" r="4"/><circle cx="17" cy="9" r="3"/><circle cx="10" cy="17" r="4.5" fill="currentColor"/></svg>,
  growth: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="6"/><path d="M12 12V2.5A9.5 9.5 0 0 1 21.5 12z" fill="currentColor"/></svg>,
  more: <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2.2"/><circle cx="12" cy="12" r="2.2"/><circle cx="19" cy="12" r="2.2"/></svg>,
};

export function TabBar() {
  const tabs = [
    { to: '/', label: 'Today', icon: I.today, end: true },
    { to: '/map', label: 'Map', icon: I.map },
    { to: '/growth', label: 'Growth', icon: I.growth },
    { to: '/more', label: 'More', icon: I.more },
  ];
  return (
    <div className="tabbar">
      <nav aria-label="Main">
        {tabs.map((t) => (
          <NavLink key={t.to} to={t.to} end={t.end} className={({ isActive }) => (isActive ? 'active' : '')}>
            {t.icon}
            <span>{t.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
