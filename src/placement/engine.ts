import type { PlacementAttempt, QuestionStep } from '../content/types';

export type PlacementItem = { id: string; strand: string; level: number; courseId: string; step: QuestionStep };
type StrandState = { levels: number[]; lo: number; hi: number };

/**
 * Adaptive placement. Each strand is an ordered ladder of levels; we binary-search each ladder for the
 * learner's frontier (first level not yet known), interleaving strands round-robin, until every strand
 * is located or maxItems questions have been asked. "I don't know" counts as wrong.
 */
export class PlacementSession {
  private strands = new Map<string, StrandState>();
  private order: string[] = [];
  private turn = 0;
  private asked = new Set<string>();
  private pending: PlacementItem | null = null;
  readonly answers: { itemId: string; correct: boolean }[] = [];

  constructor(private items: PlacementItem[], private maxItems = 22) {
    for (const it of items) {
      if (!this.strands.has(it.strand)) { this.strands.set(it.strand, { levels: [], lo: 0, hi: -1 }); this.order.push(it.strand); }
      const s = this.strands.get(it.strand)!;
      if (!s.levels.includes(it.level)) s.levels.push(it.level);
    }
    for (const s of this.strands.values()) { s.levels.sort((a, b) => a - b); s.hi = s.levels.length - 1; }
  }

  get count() { return this.answers.length; }
  get estimatedTotal() {
    let est = 0;
    for (const s of this.strands.values()) { const span = s.hi - s.lo + 1; est += span > 0 ? Math.ceil(Math.log2(span + 1)) : 0; }
    return Math.min(this.maxItems, this.answers.length + est);
  }

  next(): PlacementItem | null {
    if (this.pending) return this.pending;
    if (this.answers.length >= this.maxItems) return null;
    for (let k = 0; k < this.order.length; k++) {
      const name = this.order[(this.turn + k) % this.order.length];
      const s = this.strands.get(name)!;
      if (s.lo > s.hi) continue;
      const mid = Math.floor((s.lo + s.hi) / 2);
      const level = s.levels[mid];
      const item = this.items.find((i) => i.strand === name && i.level === level && !this.asked.has(i.id));
      if (!item) { s.lo = mid + 1; k--; continue; } // no unused item at this level: treat as known and move on
      this.turn = (this.turn + k + 1) % this.order.length;
      this.pending = item;
      return item;
    }
    return null;
  }

  answer(itemId: string, correct: boolean) {
    const item = this.items.find((i) => i.id === itemId);
    if (!item || this.asked.has(itemId)) return;
    this.asked.add(itemId);
    if (this.pending?.id === itemId) this.pending = null;
    this.answers.push({ itemId, correct });
    const s = this.strands.get(item.strand)!;
    const idx = s.levels.indexOf(item.level);
    if (correct) s.lo = Math.max(s.lo, idx + 1); else s.hi = Math.min(s.hi, idx - 1);
  }

  /** Frontier per strand (index of first unknown level) and, per course, the share of its levels below the frontier. */
  result(date: string, id = `p-${date}-${Math.random().toString(36).slice(2, 8)}`): PlacementAttempt & { frontier: Record<string, number> } {
    const frontier: Record<string, number> = {};
    const perCourse: Record<string, { passed: number; total: number }> = {};
    for (const [name, s] of this.strands) {
      frontier[name] = s.levels[Math.min(s.lo, s.levels.length - 1)] + (s.lo >= s.levels.length ? 1 : 0);
      for (const lvl of s.levels) {
        const courses = new Set(this.items.filter((i) => i.strand === name && i.level === lvl).map((i) => i.courseId));
        for (const c of courses) {
          perCourse[c] ??= { passed: 0, total: 0 };
          perCourse[c].total++;
          if (s.levels.indexOf(lvl) < s.lo) perCourse[c].passed++;
        }
      }
    }
    const results: Record<string, number> = {};
    for (const [c, v] of Object.entries(perCourse)) results[c] = v.passed / v.total;
    return { id, date, results, answers: [...this.answers], frontier };
  }
}
