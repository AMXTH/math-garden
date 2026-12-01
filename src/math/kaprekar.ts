/** Kaprekar's routine at a fixed digit width: arrange digits largest-first and smallest-first (keeping zeros), subtract. */
export function kStep(n: number, width: number): number {
  const ds = String(n).padStart(width, '0').split('').sort();
  return Number([...ds].reverse().join('')) - Number(ds.join(''));
}

export type Orbit = {
  /** Every value visited, starting with the start value, ending just before the first repeat. */
  path: number[];
  /** Index in `path` where the repeating part begins. */
  cycleStart: number;
  /** The attractor: a single resting value (length 1) or a moving cycle. */
  cycle: number[];
};

/** Runs the routine until a value repeats. Always terminates: there are only finitely many numbers of a given width. */
export function kaprekarOrbit(start: number, width: number): Orbit {
  const path: number[] = [];
  const seen = new Map<number, number>();
  let n = start;
  while (!seen.has(n)) { seen.set(n, path.length); path.push(n); n = kStep(n, width); }
  const cycleStart = seen.get(n)!;
  return { path, cycleStart, cycle: path.slice(cycleStart) };
}

export const pad = (n: number, width: number) => String(n).padStart(width, '0');

/** All nonzero attractors at a width (exhaustive over digit multisets). Practical up to about width 10. */
export function attractorsAt(width: number): { fixed: string[]; cycles: string[][] } {
  const found = new Map<string, number[]>();
  const counts = Array(10).fill(0);
  const visit = (digit: number, left: number) => {
    if (digit === 9) {
      counts[9] = left;
      if (counts.some((c) => c === width)) return; // repdigit
      const asc = counts.flatMap((c, d) => Array(c).fill(d)).join('');
      const first = Number([...asc].reverse().join('')) - Number(asc);
      const { cycle } = kaprekarOrbit(first, width);
      if (cycle.length === 1 && cycle[0] === 0) return;
      const m = cycle.indexOf(Math.min(...cycle));
      const norm = [...cycle.slice(m), ...cycle.slice(0, m)];
      found.set(norm.join(','), norm);
      return;
    }
    for (let c = 0; c <= left; c++) { counts[digit] = c; visit(digit + 1, left - c); }
  };
  visit(0, width);
  const all = [...found.values()];
  return {
    fixed: all.filter((c) => c.length === 1).map((c) => pad(c[0], width)).sort(),
    cycles: all.filter((c) => c.length > 1).map((c) => c.map((x) => pad(x, width))).sort((a, b) => a.length - b.length || a.join().localeCompare(b.join())),
  };
}
