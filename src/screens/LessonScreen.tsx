import { useNavigate, useParams } from 'react-router-dom';
import { getCourse, getLesson } from '../content/registry';
import { LessonPlayer } from '../lesson/LessonPlayer';
import { progressStore, useProgress } from '../store/progress';
import { todayISO } from '../review/scheduler';
import { courseMastery } from '../content/progressMath';
import { aiConfigured } from '../config';
import { askTutor } from '../ai/client';

export default function LessonScreen() {
  const { lessonId = '' } = useParams();
  const nav = useNavigate();
  const lesson = getLesson(lessonId);
  const saved = useProgress((s) => s.data.lessons[lessonId]);
  if (!lesson) return <main className="screen"><h1 className="screen-title">Lesson not found</h1></main>;
  const startAt = saved && !saved.completed ? saved.stepIndex : 0;
  const course = getCourse(lesson.courseId);
  return (
    <LessonPlayer
      key={lesson.id}
      lesson={lesson}
      startAt={startAt}
      tutor={aiConfigured() ? askTutor : undefined}
      onExit={() => nav(course ? `/course/${course.id}` : '/')}
      onStepComplete={(stepId, result, next) => {
        const st = progressStore.getState();
        const step = lesson.steps.find((s) => s.id === stepId);
        st.saveStep(lesson.id, next, result, step?.kind === 'question' ? step.conceptId : undefined, todayISO());
        if (step?.kind === 'translate') st.learnTerm(step.termId);
      }}
      onFinish={() => {
        const st = progressStore.getState();
        st.completeLesson(lesson.id, todayISO());
        if (course) {
          const m = courseMastery(course, progressStore.getState().data);
          if (m > (st.data.mastery[course.id] ?? 0)) st.setMastery(course.id, m);
        }
        void st.flush();
        nav(course ? `/course/${course.id}` : '/');
      }}
    />
  );
}
