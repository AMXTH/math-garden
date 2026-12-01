import { aiConfigured, aiProxyUrl } from '../config';
import type { QuestionStep } from '../content/types';
import type { AiTask, TutorStyle } from './prompts';
import { makeProblem, verifyWording, type Problem } from './practice';
import { getIdToken } from '../sync/firebase';

export class AiUnavailable extends Error {}

async function callProxy(task: AiTask): Promise<string> {
  if (!aiConfigured()) throw new AiUnavailable('The AI tutor is not set up.');
  if (typeof navigator !== 'undefined' && !navigator.onLine) throw new AiUnavailable('You’re offline.');
  const token = await getIdToken();
  if (!token) throw new AiUnavailable('Sign in (Settings) to use the AI tutor.');
  const res = await fetch(aiProxyUrl!, { method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` }, body: JSON.stringify(task) });
  if (res.status === 429) throw new AiUnavailable('The tutor has reached today’s limit. Back tomorrow!');
  if (!res.ok) throw new AiUnavailable('The tutor couldn’t answer just now.');
  const data = (await res.json()) as { text?: string };
  if (!data.text) throw new AiUnavailable('The tutor couldn’t answer just now.');
  return data.text;
}

const answerText = (s: QuestionStep) => {
  const a = s.answer;
  if (a.kind === 'fraction') return `${a.value[0]}/${a.value[1]}`;
  if (a.kind === 'number') return String(a.value);
  if (a.kind === 'choice') return s.options?.find((o) => o.id === a.correct)?.label ?? a.correct;
  if (a.kind === 'order') return a.correct.map((id) => s.options?.find((o) => o.id === id)?.label ?? id).join(' < ');
  return '(an interactive answer)';
};
const responseText = (s: QuestionStep, r: unknown) => {
  if (s.input === 'choice') return s.options?.find((o) => o.id === r)?.label ?? '';
  return typeof r === 'string' || typeof r === 'number' ? String(r) : '';
};

/** Asks the tutor to re-explain a step. Explains the known answer; never solves afresh. */
export function askTutor(step: QuestionStep, response: unknown, style: TutorStyle): Promise<string> {
  return callProxy({ task: 'tutor', payload: { prompt: step.prompt, correctAnswer: answerText(step), explanation: step.explanation, learnerAnswer: responseText(step, response), style } });
}

/** Plain-text version of a generated problem, for the AI to re-word. */
const plainOf = (p: Problem) => p.step.prompt.replace(/\\frac\{(\d+)\}\{(\d+)\}/g, '$1/$2').replace(/\\times/g, '×').replace(/\\div/g, '÷').replace(/\\;|\\text\{([^}]*)\}|\$/g, (m, t) => t ?? '').replace(/\\bmod/g, 'mod');

/**
 * Generates n practice problems locally. If the AI is available, it re-words each as a story;
 * any wording that changes a number is discarded and the plain version is used.
 */
export async function generatePractice(templateId: string, n: number, seed = Date.now(), reword?: (task: AiTask) => Promise<string>): Promise<QuestionStep[]> {
  const problems = Array.from({ length: n }, (_, i) => makeProblem(templateId, seed + i * 7919));
  const ask = reword ?? (aiConfigured() ? callProxy : null);
  if (!ask) return problems.map((p) => p.step);
  return Promise.all(problems.map(async (p) => {
    try {
      const text = (await ask({ task: 'practice', payload: { plainProblem: plainOf(p), numbers: p.numbers } })).trim();
      return verifyWording(text, p) ? { ...p.step, prompt: text.replace(/(?<!\\)\$(?=\d)/g, '\\$') + `\n\n${p.step.prompt}` } : p.step;
    } catch {
      return p.step;
    }
  }));
}
