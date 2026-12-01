import { Link } from 'react-router-dom';
import { getCourse, getLesson, trackOf } from '../content/registry';
import { nextLessonIn } from '../content/progressMath';
import { useProgress, type ProgressData } from '../store/progress';
import { addDays, isDue, todayISO } from '../review/scheduler';
import { Art } from '../ui/art';
import './screens.css';

/** The lesson to put in front of the learner: an unfinished one, else the next in their course, else a starting point. */
export function pickNextLesson(data: ProgressData): { lessonId: string; resume: boolean } | null {
  const inProgress = Object.entries(data.lessons).filter(([id, p]) => !p.completed && p.stepIndex > 0 && getLesson(id));
  if (data.lastLessonId && inProgress.some(([id]) => id === data.lastLessonId)) return { lessonId: data.lastLessonId, resume: true };
  if (inProgress.length) return { lessonId: inProgress[0][0], resume: true };
  const lastCourse = data.lastLessonId ? getCourse(getLesson(data.lastLessonId)?.courseId ?? '') : undefined;
  if (lastCourse) {
    const n = lastCourse.lessonIds.find((id) => !data.lessons[id]?.completed);
    if (n) return { lessonId: n, resume: false };
  }
  for (const cid of ['fractions-1', 'dr-intro', 'language-1', 'fractions-2', 'algebra-1', 'fractions-3', 'dr-mod', 'dr-patterns']) {
    const c = getCourse(cid);
    if (c?.status === 'ready' && c.lessonIds.some((id) => !data.lessons[id]?.completed)) return { lessonId: nextLessonIn(c, data)!, resume: false };
  }
  return null;
}

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export default function Today() {
  const data = useProgress((s) => s.data);
  const today = todayISO();
  const due = Object.values(data.reviews).filter((c) => isDue(c, today)).length;
  const next = pickNextLesson(data);
  const lesson = next ? getLesson(next.lessonId) : undefined;
  const track = lesson ? trackOf(lesson.courseId) : undefined;
  const dow = (new Date(today + 'T12:00:00').getDay() + 6) % 7;
  const week = DAYS.map((d, i) => { const date = addDays(today, i - dow); return { d, date, on: (data.activity[date] ?? 0) > 0, isToday: i === dow }; });
  const daysThisWeek = week.filter((w) => w.on).length;
  const hour = new Date().getHours();
  const greet = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const tookPlacement = data.placements.some((p) => !p.id.startsWith('seed'));
  return (
    <main className="screen today">
      <p className="eyebrow">{new Date(today + 'T12:00:00').toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</p>
      <h1 className="screen-title">{greet}.</h1>

      {lesson && next ? (
        <Link to={`/lesson/${lesson.id}`} className="hero-card" style={{ ['--track' as string]: track?.color ?? 'var(--sage)' }} aria-label={`${next.resume ? 'Continue' : 'Start'}: ${lesson.title}`}>
          <span className="hero-art"><Art id={lesson.art ?? 'seedling'} /></span>
          <span className="eyebrow">{track?.title}</span>
          <span className="hero-title">{lesson.title}</span>
          <span className="hero-foot">
            <span className="small">{lesson.blurb}</span>
            <span className="hero-go">{next.resume ? 'Continue' : 'Start'}</span>
          </span>
        </Link>
      ) : (
        <div className="card"><p>You’ve finished every lesson planted so far. New ones are on the way — try a puzzle meanwhile.</p></div>
      )}

      <section aria-label="Session size" className="session-row">
        <Link to="/session/quick" className="session-btn"><span className="orb small-orb" /><strong>Quick</strong><span className="small muted">~3 min · review</span></Link>
        <Link to={lesson ? `/lesson/${lesson.id}` : '/map'} className="session-btn"><span className="orb mid-orb" /><strong>Standard</strong><span className="small muted">~15 min · a lesson</span></Link>
        <Link to="/session/full" className="session-btn"><span className="orb big-orb" /><strong>Full</strong><span className="small muted">~25 min · all three</span></Link>
      </section>

      <div className="split">
        <Link to="/session/quick" className="stat-card">
          <span className="stat-num">{due}</span>
          <span className="small">{due === 1 ? 'idea' : 'ideas'} ready to review</span>
        </Link>
        <div className="stat-card week" aria-label={`Learned on ${daysThisWeek} days this week`}>
          <span className="week-dots">{week.map((w, i) => <span key={i} className={`wd ${w.on ? 'on' : ''} ${w.isToday ? 'today' : ''}`}>{w.d}</span>)}</span>
          <span className="small">{daysThisWeek === 0 ? 'A fresh week' : `${daysThisWeek} ${daysThisWeek === 1 ? 'day' : 'days'} this week`}</span>
        </div>
      </div>

      {!tookPlacement && (
        <Link to="/placement" className="card nudge-card">
          <Art id="rings" />
          <span><strong>Find your level</strong><span className="small muted">A short, friendly check that maps what you already know. Retake it any time to see how far you’ve grown.</span></span>
        </Link>
      )}

      <Link to="/puzzles" className="card nudge-card puzzle-nudge">
        <Art id="puzzle" />
        <span><strong>Puzzle corner</strong><span className="small muted">Riddles, tricks and illusions — with the math behind them.</span></span>
      </Link>
    </main>
  );
}
