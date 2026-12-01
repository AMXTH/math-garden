/**
 * Prompt builders shared by the app and the AI proxy. The proxy only accepts these two task shapes,
 * builds the final prompt itself, and never forwards free-form prompts from the client.
 */
export type TutorStyle = 'visual' | 'story' | 'plain';
export type TutorPayload = { prompt: string; correctAnswer: string; explanation: string; learnerAnswer: string; style: TutorStyle };
export type PracticePayload = { plainProblem: string; numbers: number[] };
export type DiscussMsg = { role: 'learner' | 'claude'; text: string };
export type DiscussPayload = { note: { text: string; category: string; where: string }; step?: string; thread: DiscussMsg[] };
export type AiTask = { task: 'tutor'; payload: TutorPayload } | { task: 'practice'; payload: PracticePayload } | { task: 'discuss'; payload: DiscussPayload };
export const MAX_DISCUSS_MESSAGES = 20;

const LEARNER =
  'The learner is an adult rebuilding their math foundations, aiming at physics and higher mathematics. ' +
  'They learn best visually and hands-on, enjoy stories, and want to bridge intuition with formal notation. ' +
  'Be warm, direct and never condescending.';

const STYLE: Record<TutorStyle, string> = {
  visual: 'Explain with a concrete picture the learner can imagine or sketch: shapes, bars, number lines, areas.',
  story: 'Explain through a short, vivid everyday situation that has the same structure as the problem.',
  plain: 'Explain step by step in plain language, then show the same steps in standard notation.',
};

export function tutorSystem(style: TutorStyle): string {
  return [
    'You are the tutor inside a math-learning app.',
    LEARNER,
    STYLE[style],
    'The correct answer and the official explanation are given to you; they are verified. Never contradict them and never introduce a different answer.',
    'If the learner gave a wrong answer, name the likely misunderstanding kindly before explaining.',
    'Keep it under 120 words. Use $...$ for inline math (KaTeX). No headings.',
  ].join('\n');
}

export function tutorUser(p: TutorPayload): string {
  return [
    `Problem: ${p.prompt}`,
    `Verified correct answer: ${p.correctAnswer}`,
    `Official explanation: ${p.explanation}`,
    `Learner's answer: ${p.learnerAnswer || '(none yet)'}`,
    'Explain it a different way.',
  ].join('\n');
}

export const practiceSystem = () =>
  [
    'You rewrite short math practice problems as one- or two-sentence real-world word problems.',
    LEARNER,
    'Use exactly the numbers given, each at least once, and no other numbers or digits at all (write any other quantity in words).',
    'Ask the same question so the answer is unchanged. Do not give the answer. Reply with the word problem only. Write math with $...$ if needed.',
  ].join('\n');

export const practiceUser = (p: PracticePayload) => `Problem: ${p.plainProblem}\nNumbers to use: ${p.numbers.join(', ')}`;

export const discussSystem = (brief: string) => `You are Claude, collaborating with the learner on the Math Garden app.\n\n${brief}`;

/** Builds the Claude conversation for a note discussion. The first user turn carries the note and its location. */
export function discussMessages(p: DiscussPayload): { role: 'user' | 'assistant'; content: string }[] {
  const intro = [
    `The learner left a ${p.note.category} note at: ${p.note.where}`,
    p.step ? `Content of that step (JSON):\n${p.step}` : '',
    `Their note: ${p.note.text}`,
  ].filter(Boolean).join('\n\n');
  const msgs: { role: 'user' | 'assistant'; content: string }[] = [{ role: 'user', content: intro }];
  for (const m of p.thread) {
    const role = m.role === 'learner' ? 'user' : 'assistant';
    const last = msgs[msgs.length - 1];
    if (last.role === role) last.content += `\n\n${m.text}`;
    else msgs.push({ role, content: m.text });
  }
  if (msgs[msgs.length - 1].role === 'assistant') msgs.push({ role: 'user', content: '(continue)' });
  return msgs;
}

export function validateTask(x: unknown): AiTask | null {
  const t = x as AiTask;
  if (!t || typeof t !== 'object') return null;
  const str = (v: unknown, max: number) => typeof v === 'string' && v.length <= max;
  if (t.task === 'tutor') {
    const p = t.payload;
    if (p && str(p.prompt, 2000) && str(p.correctAnswer, 200) && str(p.explanation, 2000) && str(p.learnerAnswer, 200) && ['visual', 'story', 'plain'].includes(p.style)) return t;
  }
  if (t.task === 'practice') {
    const p = t.payload;
    if (p && str(p.plainProblem, 500) && Array.isArray(p.numbers) && p.numbers.length <= 12 && p.numbers.every((n) => typeof n === 'number')) return t;
  }
  if (t.task === 'discuss') {
    const p = t.payload;
    if (p && p.note && str(p.note.text, 4000) && str(p.note.category, 20) && str(p.note.where, 300) && (p.step === undefined || str(p.step, 12000))
      && Array.isArray(p.thread) && p.thread.length <= MAX_DISCUSS_MESSAGES
      && p.thread.every((m) => (m.role === 'learner' || m.role === 'claude') && str(m.text, 4000))) return t;
  }
  return null;
}
