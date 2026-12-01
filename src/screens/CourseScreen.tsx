import { Link, useNavigate, useParams } from 'react-router-dom';
import { getCourse, getLesson, trackOf } from '../content/registry';
import { useProgress } from '../store/progress';
import { courseMastery, nextLessonIn, prereqsMet } from '../content/progressMath';
import { Button } from '../ui/components/Button';
import { Ring } from '../ui/components/Ring';
import { Art } from '../ui/art';
import { templatesFor } from '../ai/practice';
import './screens.css';

export default function CourseScreen() {
  const { courseId = '' } = useParams();
  const nav = useNavigate();
  const data = useProgress((s) => s.data);
  const course = getCourse(courseId);
  if (!course) return <main className="screen"><h1 className="screen-title">Course not found</h1></main>;
  const track = trackOf(course.id)!;
  const mastery = courseMastery(course, data);
  const unmet = course.prereqs.map((p) => getCourse(p)).filter((c) => c && c.status === 'ready' && !prereqsMet({ ...course, prereqs: [c.id] }, data, getCourse));
  const next = course.status === 'ready' ? nextLessonIn(course, data) : undefined;
  return (
    <main className="screen course">
      <button type="button" className="icon-btn" aria-label="Back" onClick={() => nav(-1)}>←</button>
      <div className="course-hero" style={{ ['--track' as string]: track.color }}>
        <div className="course-hero-text">
          <p className="eyebrow">{track.title}</p>
          <h1 className="screen-title">{course.title}</h1>
          <p className="muted">{course.blurb}</p>
        </div>
        <Ring value={mastery} size={86} color={track.color} label={`${Math.round(mastery * 100)}%`} />
      </div>

      {course.status === 'soon' ? (
        <div className="card soon-card">
          <Art id="seedling" />
          <h2 className="display">Coming soon</h2>
          <p className="muted">This part of the garden hasn’t been planted yet. It’s on the map so you can see where the road goes.</p>
          {course.prereqs.length > 0 && <p className="small muted">Builds on: {course.prereqs.map((p) => getCourse(p)?.title ?? p).join(', ')}</p>}
        </div>
      ) : (
        <>
          {unmet.length > 0 && (
            <div className="card warn-card" role="note">
              <strong>Heads up:</strong> this course builds on {unmet.map((c) => <Link key={c!.id} to={`/course/${c!.id}`}>{c!.title}</Link>).reduce<React.ReactNode[]>((a, x, i) => (i ? [...a, ' and ', x] : [x]), [])}. You can start anyway — the hints will help.
            </div>
          )}
          <ol className="lesson-list">
            {course.lessonIds.map((id, i) => {
              const l = getLesson(id)!;
              const p = data.lessons[id];
              const state = p?.completed ? 'done' : p && p.stepIndex > 0 ? 'started' : id === next ? 'next' : 'todo';
              return (
                <li key={id}>
                  <Link to={`/lesson/${id}`} className={`lesson-row ${state}`}>
                    <span className="lesson-dot">{state === 'done' ? '✓' : i + 1}</span>
                    <span className="lesson-row-text"><strong>{l.title}</strong><span className="muted small">{l.blurb}</span></span>
                    {state === 'started' && <span className="pill">In progress</span>}
                  </Link>
                </li>
              );
            })}
          </ol>
          {(() => {
            const concepts = new Set(course.lessonIds.flatMap((id) => getLesson(id)!.steps.flatMap((st) => (st.kind === 'question' ? [st.conceptId] : []))));
            const ts = [...new Map([...concepts].flatMap((c) => templatesFor(c)).map((t) => [t.id, t])).values()];
            return ts.length > 0 && (
              <section className="practice-row" aria-label="Extra practice">
                <p className="eyebrow">Extra practice · fresh problems every time</p>
                <div className="row wrap">{ts.map((t) => <Link key={t.id} to={`/practice/${t.id}`} className="pill-btn">{t.title}</Link>)}</div>
              </section>
            );
          })()}
          {next && <Button variant="signal" block onClick={() => nav(`/lesson/${next}`)}>{unmet.length ? 'Start anyway' : data.lessons[next]?.stepIndex ? 'Continue' : mastery >= 1 ? 'Review a lesson' : 'Start'}</Button>}
        </>
      )}
    </main>
  );
}
