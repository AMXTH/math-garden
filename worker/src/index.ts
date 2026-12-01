/**
 * Math Garden proxy (Cloudflare Worker).
 *
 * - Holds the Anthropic API key and the GitHub token so neither ships inside the app.
 * - Serves only the learner's own Google account (a verified Firebase ID token whose uid is ALLOWED_UID).
 * - POST /            AI tasks (tutor, practice wording, note discussion); prompts are built here, never taken from the client.
 * - POST /notes/file  file or update a note as a GitHub issue.
 * - POST /notes/pull  issue state + builder comments for the given issues.
 * - Enforces a daily cap on AI requests per user (KV counter).
 */
import Anthropic from '@anthropic-ai/sdk';
import { verifyFirebaseToken } from './auth';
import { GitHub, fileNote, pullIssue, type AppNote } from './github';
import { discussMessages, discussSystem, practiceSystem, practiceUser, tutorSystem, tutorUser, validateTask, type AiTask } from '../../src/ai/prompts';
import { PROJECT_BRIEF } from '../../src/ai/brief';

export interface Env {
  ANTHROPIC_API_KEY: string; // secret: wrangler secret put ANTHROPIC_API_KEY
  GITHUB_TOKEN?: string; // secret: fine-grained token, Issues read/write on the app repo only
  GITHUB_REPO?: string; // e.g. AMXTH/math-garden
  FIREBASE_PROJECT_ID: string;
  ALLOWED_UID: string;
  ALLOWED_ORIGIN: string; // e.g. https://your-project.web.app
  DAILY_LIMIT?: string;
  USAGE: KVNamespace;
}

const MODEL = 'claude-opus-5-5';
function cors(env: Env, extra: Record<string, string> = {}) {
  return {
    'access-control-allow-origin': env.ALLOWED_ORIGIN,
    'access-control-allow-methods': 'POST, OPTIONS',
    'access-control-allow-headers': 'authorization, content-type',
    'access-control-max-age': '86400',
    vary: 'origin',
    ...extra,
  };
}
const json = (env: Env, status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: cors(env, { 'content-type': 'application/json' }) });

function buildRequest(task: AiTask): { system: string; messages: { role: 'user' | 'assistant'; content: string }[]; effort: 'low' | 'medium' } {
  if (task.task === 'tutor') return { system: tutorSystem(task.payload.style), messages: [{ role: 'user', content: tutorUser(task.payload) }], effort: 'low' };
  if (task.task === 'practice') return { system: practiceSystem(), messages: [{ role: 'user', content: practiceUser(task.payload) }], effort: 'low' };
  return { system: discussSystem(PROJECT_BRIEF), messages: discussMessages(task.payload), effort: 'medium' };
}

function validNote(x: unknown): AppNote | null {
  const n = x as AppNote;
  const s = (v: unknown, max: number) => typeof v === 'string' && v.length <= max;
  if (!n || !s(n.id, 64) || !s(n.text, 4000) || !s(n.category, 20) || !n.where || !s(n.where.route, 300) || !s(n.where.label, 300)) return null;
  if (!Array.isArray(n.thread) || n.thread.length > 200 || !n.thread.every((m) => s(m.text, 4000) && s(m.at, 40))) return null;
  if (n.issue !== undefined && !Number.isInteger(n.issue)) return null;
  return n;
}

async function handleAi(req: Request, env: Env, uid: string): Promise<Response> {
  const task = validateTask(await req.json().catch(() => null));
  if (!task) return json(env, 400, { error: 'bad request' });

  const day = new Date().toISOString().slice(0, 10);
  const counterKey = `count:${uid}:${day}`;
  const used = Number((await env.USAGE.get(counterKey)) ?? 0);
  if (used >= Number(env.DAILY_LIMIT ?? 100)) return json(env, 429, { error: 'daily limit reached' });
  await env.USAGE.put(counterKey, String(used + 1), { expirationTtl: 60 * 60 * 48 });

  const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });
  const { system, messages, effort } = buildRequest(task);
  try {
    const response = await client.beta.messages.create({
      model: MODEL,
      max_tokens: 16000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      output_config: { effort },
      system,
      messages,
    });
    if (response.stop_reason === 'refusal') return json(env, 422, { error: 'declined' });
    const text = response.content.flatMap((b) => (b.type === 'text' ? [b.text] : [])).join('').trim();
    if (!text) return json(env, 502, { error: 'empty response' });
    return json(env, 200, { text });
  } catch (err) {
    if (err instanceof Anthropic.RateLimitError) return json(env, 503, { error: 'busy, try again shortly' });
    if (err instanceof Anthropic.AuthenticationError) return json(env, 500, { error: 'proxy misconfigured' });
    if (err instanceof Anthropic.APIError) return json(env, 502, { error: `upstream ${err.status ?? 'error'}` });
    return json(env, 502, { error: 'upstream unreachable' });
  }
}

async function handleNotes(path: string, req: Request, env: Env): Promise<Response> {
  if (!env.GITHUB_TOKEN || !env.GITHUB_REPO) return json(env, 501, { error: 'notes filing is not configured' });
  const gh = new GitHub(env.GITHUB_TOKEN, env.GITHUB_REPO);
  const body = (await req.json().catch(() => null)) as { note?: unknown; since?: string; issues?: unknown } | null;
  try {
    if (path === '/notes/file') {
      const note = validNote(body?.note);
      if (!note) return json(env, 400, { error: 'bad note' });
      const since = typeof body?.since === 'string' ? body.since : undefined;
      return json(env, 200, { issue: await fileNote(gh, note, since, env.ALLOWED_ORIGIN) });
    }
    const issues = body?.issues;
    if (!Array.isArray(issues) || issues.length > 50 || !issues.every((n) => Number.isInteger(n))) return json(env, 400, { error: 'bad issues' });
    return json(env, 200, { updates: await Promise.all((issues as number[]).map((n) => pullIssue(gh, n))) });
  } catch (err) {
    return json(env, 502, { error: (err as Error).message });
  }
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(env) });
    if (req.method !== 'POST') return json(env, 405, { error: 'method not allowed' });

    const token = req.headers.get('authorization')?.replace(/^Bearer\s+/i, '') ?? '';
    const uid = await verifyFirebaseToken(token, env.FIREBASE_PROJECT_ID);
    if (!uid || uid !== env.ALLOWED_UID) return json(env, 401, { error: 'not allowed' });

    const path = new URL(req.url).pathname.replace(/\/+$/, '') || '/';
    if (path === '/notes/file' || path === '/notes/pull') return handleNotes(path, req, env);
    if (path === '/' || path === '/ai') return handleAi(req, env, uid);
    return json(env, 404, { error: 'not found' });
  },
};
