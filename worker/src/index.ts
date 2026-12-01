/**
 * Math Garden AI proxy (Cloudflare Worker).
 *
 * - Holds the Anthropic API key so it never ships inside the app.
 * - Serves only the learner's own Google account (a verified Firebase ID token whose uid is ALLOWED_UID).
 * - Accepts only two task shapes (tutor re-explanation, practice re-wording) and builds the prompts itself.
 * - Enforces a daily request cap per user (KV counter).
 */
import Anthropic from '@anthropic-ai/sdk';
import { verifyFirebaseToken } from './auth';
import { practiceSystem, practiceUser, tutorSystem, tutorUser, validateTask } from '../../src/ai/prompts';

export interface Env {
  ANTHROPIC_API_KEY: string; // secret: wrangler secret put ANTHROPIC_API_KEY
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

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(env) });
    if (req.method !== 'POST') return json(env, 405, { error: 'method not allowed' });

    const token = req.headers.get('authorization')?.replace(/^Bearer\s+/i, '') ?? '';
    const uid = await verifyFirebaseToken(token, env.FIREBASE_PROJECT_ID);
    if (!uid || uid !== env.ALLOWED_UID) return json(env, 401, { error: 'not allowed' });

    const task = validateTask(await req.json().catch(() => null));
    if (!task) return json(env, 400, { error: 'bad request' });

    const day = new Date().toISOString().slice(0, 10);
    const counterKey = `count:${uid}:${day}`;
    const used = Number((await env.USAGE.get(counterKey)) ?? 0);
    if (used >= Number(env.DAILY_LIMIT ?? 100)) return json(env, 429, { error: 'daily limit reached' });
    await env.USAGE.put(counterKey, String(used + 1), { expirationTtl: 60 * 60 * 48 });

    const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });
    const system = task.task === 'tutor' ? tutorSystem(task.payload.style) : practiceSystem();
    const user = task.task === 'tutor' ? tutorUser(task.payload) : practiceUser(task.payload);
    try {
      const response = await client.beta.messages.create({
        model: MODEL,
        max_tokens: 16000,
        betas: ['server-side-fallback-2026-07-01'],
        fallbacks: 'default',
        output_config: { effort: 'low' },
        system,
        messages: [{ role: 'user', content: user }],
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
  },
};
