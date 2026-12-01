import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { generatePractice, askTutor } from '../ai/client';
import { getTemplate } from '../ai/practice';
import { aiConfigured } from '../config';
import { LessonPlayer } from '../lesson/LessonPlayer';
import type { Lesson } from '../content/types';
import { progressStore } from '../store/progress';
import { todayISO } from '../review/scheduler';

/** Endless, freshly generated practice for one skill. Answers are always computed by code. */
export default function Practice() {
  const { templateId = '' } = useParams();
  const nav = useNavigate();
  const t = getTemplate(templateId);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [round, setRound] = useState(0);
  useEffect(() => {
    if (!t) return;
    let live = true;
    setLesson(null);
    void generatePractice(t.id, 5).then((steps) => { if (live) setLesson({ id: `practice-${t.id}-${round}`, courseId: 'practice', title: t.title, blurb: '', steps }); });
    return () => { live = false; };
  }, [t, round]);
  if (!t) return <main className="screen"><h1 className="screen-title">Practice not found</h1></main>;
  if (!lesson) return <main className="screen"><p className="muted">Growing fresh problems…</p></main>;
  return (
    <LessonPlayer key={lesson.id} lesson={lesson} badge={(i, n) => `${Math.min(i + 1, n)} of ${n}`}
      doneTitle="Practice set done" doneText="Five fresh problems, solved. Want another round?" finishLabel="Another round"
      tutor={aiConfigured() ? askTutor : undefined}
      onExit={() => nav(-1)}
      onStepComplete={(_id, result) => progressStore.getState().recordReview(t.concepts[0], result.correct && result.attempts <= 1, todayISO())}
      onFinish={() => setRound((r) => r + 1)} />
  );
}
