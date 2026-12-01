/** GitHub issue helpers for app notes. Pure formatting functions plus a tiny REST client (fetch only). */

export type NoteMsg = { id: string; role: 'learner' | 'claude' | 'builder'; text: string; at: string };
export type AppNote = {
  id: string; updatedAt: string; category: string; personal: boolean; margin: boolean; text: string;
  status: 'open' | 'agreed' | 'done'; agreed?: string; where: { route: string; label: string; lessonId?: string; stepId?: string };
  thread: NoteMsg[]; issue?: number;
};

/** Every comment the Worker writes carries this marker, so builder replies can be told apart. */
export const APP_MARKER = '<!-- math-garden-app -->';

export function issueTitle(n: AppNote): string {
  const first = n.text.split('\n')[0].trim();
  const t = `[${n.category}] ${n.where.label} — ${first}`;
  return t.length > 80 ? `${t.slice(0, 79)}…` : t;
}

export function issueLabels(n: AppNote): string[] {
  return ['app-note', `cat:${n.category}`, ...(n.personal ? ['personal'] : []), ...(n.margin ? ['margin'] : []), ...(n.status === 'agreed' ? ['agreed'] : [])];
}

export function issueBody(n: AppNote, appOrigin: string): string {
  return [
    `**Where:** [${n.where.label}](${appOrigin}${n.where.route})${n.where.lessonId ? ` · lesson \`${n.where.lessonId}\`` : ''}${n.where.stepId ? ` · step \`${n.where.stepId}\`` : ''}`,
    `**Category:** ${n.category}${n.personal ? ' · personal taste' : ''}${n.margin ? ' · author’s margin' : ''}`,
    '',
    '### Note',
    n.text,
    ...(n.agreed ? ['', '### Agreed edit request', n.agreed] : []),
    '',
    `<!-- app-note:${n.id} -->`,
    APP_MARKER,
  ].join('\n');
}

export const commentBody = (m: NoteMsg) => `**${m.role === 'learner' ? 'Learner' : 'Claude (in-app)'}:**\n\n${m.text}\n\n${APP_MARKER}`;

/** Thread messages that still need posting as issue comments. */
export const unpostedMessages = (n: AppNote, since?: string) => n.thread.filter((m) => m.role !== 'builder' && (!since || m.at > since));

export class GitHub {
  constructor(private token: string, private repo: string, private f: typeof fetch = fetch) {}
  private async call<T>(method: string, path: string, body?: unknown): Promise<T> {
    const res = await this.f(`https://api.github.com/repos/${this.repo}${path}`, {
      method,
      headers: { authorization: `Bearer ${this.token}`, accept: 'application/vnd.github+json', 'x-github-api-version': '2022-11-28', 'user-agent': 'math-garden-proxy', ...(body ? { 'content-type': 'application/json' } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!res.ok) throw new Error(`GitHub ${method} ${path} → ${res.status}`);
    return (await res.json()) as T;
  }
  createIssue = (title: string, body: string, labels: string[]) => this.call<{ number: number }>('POST', '/issues', { title, body, labels });
  updateIssue = (num: number, patch: { title?: string; body?: string; labels?: string[] }) => this.call<{ number: number }>('PATCH', `/issues/${num}`, patch);
  comment = (num: number, body: string) => this.call<{ id: number }>('POST', `/issues/${num}/comments`, { body });
  getIssue = (num: number) => this.call<{ state: 'open' | 'closed' }>('GET', `/issues/${num}`);
  comments = (num: number) => this.call<{ id: number; body: string; created_at: string }[]>('GET', `/issues/${num}/comments?per_page=100`);
}

/** Creates or updates the issue for a note and posts any new thread messages. Returns the issue number. */
export async function fileNote(gh: GitHub, n: AppNote, since: string | undefined, appOrigin: string): Promise<number> {
  const title = issueTitle(n), body = issueBody(n, appOrigin), labels = issueLabels(n);
  const num = n.issue ? (await gh.updateIssue(n.issue, { title, body, labels })).number : (await gh.createIssue(title, body, labels)).number;
  for (const m of unpostedMessages(n, n.issue ? since : undefined)) await gh.comment(num, commentBody(m));
  return num;
}

/** Issue state and the builder's comments (anything not written by the app). */
export async function pullIssue(gh: GitHub, num: number) {
  const [issue, comments] = await Promise.all([gh.getIssue(num), gh.comments(num)]);
  return {
    issue: num,
    state: issue.state,
    builderComments: comments.filter((c) => !c.body.includes(APP_MARKER)).map((c) => ({ id: String(c.id), text: c.body, at: c.created_at })),
  };
}
