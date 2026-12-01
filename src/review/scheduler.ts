export type ReviewCard = { conceptId: string; intervalDays: number; due: string; lapses: number };

export const LADDER = [1, 3, 7, 16, 35, 80];

export function addDays(isoDate: string, days: number): string {
  const d = new Date(isoDate + 'T12:00:00Z');
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}
export const isDue = (c: ReviewCard, today: string) => c.due <= today;
export const todayISO = (d = new Date()) => {
  const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return z.toISOString().slice(0, 10);
};

/** Expanding-interval schedule: correct climbs one rung of LADDER, wrong drops two rungs (min first rung). */
export function schedule(card: ReviewCard | undefined, conceptId: string, correct: boolean, today: string): ReviewCard {
  const rung = card ? Math.max(0, LADDER.indexOf(card.intervalDays)) : -1;
  const next = correct ? Math.min(LADDER.length - 1, rung + 1) : Math.max(0, rung - 2);
  const intervalDays = LADDER[next];
  return { conceptId, intervalDays, due: addDays(today, intervalDays), lapses: (card?.lapses ?? 0) + (correct ? 0 : 1) };
}
