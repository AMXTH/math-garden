import type { ReactNode } from 'react';

/*
 * Flat geometric illustrations in the reference-03 style: thick ink outlines, a solid offset "shadow" block,
 * and a limited palette (ink, signal red, cobalt, butter). Objects only — never people.
 * Every illustration depicts the concept it sits next to.
 */
const INK = '#141414', RED = '#F0412A', BLUE = '#2F5BEA', BUTTER = '#F2DE8A', PAPER = '#FFFFFF', SAGE = '#C9D8A6';
const S = { stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
const svg = (children: ReactNode, vb = '0 0 220 160') => <svg viewBox={vb} xmlns="http://www.w3.org/2000/svg">{children}</svg>;

export const ART: Record<string, () => ReactNode> = {
  /** A plate holding a pie cut into quarters, three of them red: 3/4. */
  'fraction-plate': () => svg(<>
    <ellipse cx={118} cy={92} rx={78} ry={56} fill={INK} />
    <ellipse cx={108} cy={84} rx={78} ry={56} fill={PAPER} {...S} />
    <circle cx={108} cy={82} r={44} fill={BUTTER} {...S} />
    <path d="M108,82 L108,38 A44,44 0 1,1 64,82 Z" fill={RED} {...S} />
    <path d="M108,38 V126 M64,82 H152" {...S} fill="none" />
  </>),
  /** A measuring jug half full: equivalent fractions as the same level, different markings. */
  'measuring-cup': () => svg(<>
    <path d="M70,34 h86 l-8,102 h-70 z" fill={INK} transform="translate(8 8)" />
    <path d="M70,34 h86 l-8,102 h-70 z" fill={PAPER} {...S} />
    <path d="M74,86 h78 l-4,50 h-70 z" fill={BLUE} {...S} />
    <path d="M156,52 q26,6 22,30 q-4,20 -26,20" fill="none" {...S} />
    {[52, 69, 86, 103, 120].map((y, i) => <path key={y} d={`M76,${y} h${i % 2 ? 10 : 18}`} {...S} strokeWidth={4} />)}
    <text x={84} y={118} fontSize={15} fontWeight={800} fill={PAPER} fontFamily="Inter Tight, sans-serif">½ = 2/4</text>
  </>),
  /** A balance scale: equations keep both sides level. */
  balance: () => svg(<>
    <path d="M110,40 V132 M76,138 h68" {...S} fill="none" transform="translate(6 4)" stroke={INK} />
    <path d="M110,40 V132 M76,138 h68" {...S} fill="none" />
    <path d="M40,48 H180" {...S} />
    <circle cx={110} cy={44} r={9} fill={RED} {...S} />
    <path d="M40,48 l-22,44 h44 z M180,48 l-22,44 h44 z" fill="none" {...S} strokeWidth={3} />
    <path d="M14,92 h52 a26,14 0 0 1 -52,0 z" fill={BLUE} {...S} />
    <path d="M154,92 h52 a26,14 0 0 1 -52,0 z" fill={BUTTER} {...S} />
    <rect x={30} y={70} width={20} height={20} rx={3} fill={BLUE} {...S} />
    <circle cx={172} cy={82} r={7} fill={RED} {...S} /><circle cx={188} cy={82} r={7} fill={RED} {...S} />
  </>),
  /** A nine-position wheel with the 3-6-9 triangle and the doubling path drawn through it. */
  'nine-wheel': () => {
    const pt = (k: number, r = 56) => [110 + r * Math.sin((k / 9) * 2 * Math.PI), 80 - r * Math.cos((k / 9) * 2 * Math.PI)];
    const path = (ks: number[]) => ks.map((k, i) => `${i ? 'L' : 'M'}${pt(k).join(',')}`).join(' ') + ' Z';
    return svg(<>
      <circle cx={118} cy={88} r={66} fill={INK} />
      <circle cx={110} cy={80} r={66} fill={PAPER} {...S} />
      <path d={path([3, 6, 0])} fill="none" stroke={RED} strokeWidth={5} strokeLinejoin="round" />
      <path d={path([1, 2, 4, 8, 7, 5])} fill="none" stroke={BLUE} strokeWidth={4} strokeLinejoin="round" />
      {Array.from({ length: 9 }, (_, k) => { const [x, y] = pt(k); return <g key={k}><circle cx={x} cy={y} r={11} fill={k % 3 === 0 ? BUTTER : PAPER} {...S} strokeWidth={3} /><text x={x} y={y + 5} textAnchor="middle" fontSize={13} fontWeight={800} fill={INK} fontFamily="Inter Tight, sans-serif">{k || 9}</text></g>; })}
    </>);
  },
  /** A ruler laid out as a number line with a red marker. */
  'number-ruler': () => svg(<>
    <rect x={22} y={66} width={184} height={46} rx={6} fill={INK} />
    <rect x={14} y={58} width={184} height={46} rx={6} fill={BUTTER} {...S} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${30 + i * 19},58 v${i % 4 === 0 ? 22 : 12}`} {...S} strokeWidth={3} />)}
    <path d="M106,20 l-14,22 h28 z" fill={RED} {...S} />
    <path d="M106,42 V58" {...S} />
  </>),
  /** An area grid: a red strip crossing a blue strip, overlap in ink — multiplication. */
  'grid-tile': () => svg(<>
    <rect x={64} y={24} width={110} height={110} fill={INK} />
    <rect x={56} y={16} width={110} height={110} fill={PAPER} {...S} />
    <rect x={56} y={16} width={55} height={110} fill={RED} opacity={0.9} />
    <rect x={56} y={71} width={110} height={55} fill={BLUE} opacity={0.9} />
    <rect x={56} y={71} width={55} height={55} fill={INK} />
    <path d="M83.5,16 V126 M111,16 V126 M138.5,16 V126 M56,43.5 H166 M56,71 H166 M56,98.5 H166" stroke={PAPER} strokeWidth={2} />
    <rect x={56} y={16} width={110} height={110} fill="none" {...S} />
  </>),
  /** Interlocking gears: a function machine. */
  gears: () => {
    const gear = (cx: number, cy: number, r: number, teeth: number, fill: string) => {
      const d: string[] = [];
      for (let i = 0; i < teeth * 2; i++) {
        const a = (i / (teeth * 2)) * Math.PI * 2, rr = i % 2 ? r : r + 9;
        d.push(`${i ? 'L' : 'M'}${cx + rr * Math.cos(a)},${cy + rr * Math.sin(a)}`);
      }
      return <g><path d={d.join(' ') + 'Z'} fill={fill} {...S} /><circle cx={cx} cy={cy} r={r * 0.35} fill={PAPER} {...S} /></g>;
    };
    return svg(<>{gear(84, 86, 40, 10, BUTTER)}{gear(150, 56, 26, 8, INK)}<path d="M150,108 a28,28 0 0 0 26,-20" fill="none" {...S} /><path d="M176,88 l2,-12 l-12,6" fill="none" {...S} /></>);
  },
  /** A magnifying glass: zooming in. */
  magnifier: () => svg(<>
    <circle cx={98} cy={70} r={44} fill={INK} transform="translate(6 6)" />
    <circle cx={98} cy={70} r={44} fill={BLUE} {...S} />
    <path d="M78,52 a26,26 0 0 1 24,-8" fill="none" stroke={PAPER} strokeWidth={6} strokeLinecap="round" />
    <path d="M130,102 L172,144" stroke={INK} strokeWidth={16} strokeLinecap="round" />
  </>),
  /** A seedling in a pot: something growing. */
  seedling: () => svg(<>
    <path d="M78,96 h72 l-10,46 h-52 z" fill={INK} transform="translate(7 5)" />
    <path d="M78,96 h72 l-10,46 h-52 z" fill={RED} {...S} />
    <path d="M114,96 V52" {...S} />
    <path d="M114,66 q-34,-4 -38,-34 q32,2 38,34 z" fill={SAGE} {...S} />
    <path d="M114,56 q30,-6 36,-32 q-30,0 -36,32 z" fill={SAGE} {...S} />
  </>),
  /** A compass drawing a circle. */
  compass: () => svg(<>
    <circle cx={110} cy={96} r={46} fill="none" stroke={BLUE} strokeWidth={5} strokeDasharray="10 9" />
    <path d="M110,22 L86,128 M110,22 L140,122" {...S} />
    <circle cx={110} cy={22} r={9} fill={RED} {...S} />
    <path d="M136,112 l8,16 l-2,-18 z" fill={INK} {...S} />
  </>),
  /** A sine wave over a circle: motion seen from the side. */
  wave: () => svg(<>
    <circle cx={50} cy={80} r={34} fill={PAPER} {...S} />
    <circle cx={74} cy={56} r={7} fill={RED} {...S} />
    <path d="M74,56 H96" stroke={INK} strokeWidth={3} strokeDasharray="5 5" />
    <path d="M96,56 C116,56 120,104 140,104 S164,56 184,56 S206,80 212,80" fill="none" stroke={BLUE} strokeWidth={6} strokeLinecap="round" />
  </>),
  /** An open book with a translation arrow: the dictionary. */
  book: () => svg(<>
    <path d="M30,40 q40,-14 80,6 q40,-20 80,-6 v90 q-40,-14 -80,6 q-40,-20 -80,-6 z" fill={INK} transform="translate(7 7)" />
    <path d="M30,40 q40,-14 80,6 q40,-20 80,-6 v90 q-40,-14 -80,6 q-40,-20 -80,-6 z" fill={PAPER} {...S} />
    <path d="M110,46 V136" {...S} />
    <text x={70} y={96} textAnchor="middle" fontSize={30} fontWeight={800} fill={RED} fontFamily="Fraunces, serif">¾</text>
    <text x={150} y={96} textAnchor="middle" fontSize={22} fontWeight={800} fill={BLUE} fontFamily="Inter Tight, sans-serif">n/d</text>
  </>),
  /** A puzzle piece. */
  puzzle: () => svg(<>
    <path d="M60,40 h36 a14,14 0 1 1 28,0 h36 v36 a14,14 0 1 1 0,28 v36 h-100 z" fill={INK} transform="translate(7 7)" />
    <path d="M60,40 h36 a14,14 0 1 1 28,0 h36 v36 a14,14 0 1 1 0,28 v36 h-100 z" fill={BUTTER} {...S} />
    <text x={108} y={106} textAnchor="middle" fontSize={36} fontWeight={800} fill={INK} fontFamily="Fraunces, serif">?</text>
  </>),
  /** Concentric rings filling up: the growth map. */
  rings: () => svg(<>
    {[60, 44, 28].map((r, i) => <circle key={r} cx={110} cy={80} r={r} fill="none" stroke={[BUTTER, BLUE, RED][i]} strokeWidth={12} strokeDasharray={`${r * 4.2} 999`} transform="rotate(-90 110 80)" strokeLinecap="round" />)}
    <circle cx={110} cy={80} r={10} fill={INK} />
  </>),
  /** A star polygon drawn by wrapping a times-table round a circle. */
  'star-circle': () => {
    const pt = (i: number, n: number) => [110 + 60 * Math.sin((i / n) * 2 * Math.PI), 80 - 60 * Math.cos((i / n) * 2 * Math.PI)];
    const n = 9;
    return svg(<>
      <circle cx={118} cy={88} r={64} fill={INK} />
      <circle cx={110} cy={80} r={64} fill={PAPER} {...S} />
      {Array.from({ length: n }, (_, i) => { const [a, b] = pt(i, n), [c, d] = pt((i * 4) % n, n); return <line key={i} x1={a} y1={b} x2={c} y2={d} stroke={RED} strokeWidth={4} />; })}
      {Array.from({ length: n }, (_, i) => { const [a, b] = pt(i, n); return <circle key={i} cx={a} cy={b} r={5} fill={INK} />; })}
    </>);
  },
  /** Squares spiralling by Fibonacci sizes. */
  spiral: () => svg(<>
    <g transform="translate(46 22)">
      <rect x={0} y={0} width={80} height={80} fill={BUTTER} {...S} />
      <rect x={80} y={0} width={50} height={50} fill={RED} {...S} />
      <rect x={100} y={50} width={30} height={30} fill={BLUE} {...S} />
      <rect x={80} y={60} width={20} height={20} fill={PAPER} {...S} />
      <rect x={80} y={50} width={10} height={10} fill={INK} {...S} strokeWidth={3} />
      <path d="M0,80 A80,80 0 0 1 80,0 A50,50 0 0 1 130,50 A30,30 0 0 1 100,80" fill="none" stroke={INK} strokeWidth={4} />
    </g>
  </>),
  /** Four digit tiles reshuffled: Kaprekar's routine. */
  tiles: () => svg(<>
    {['6', '1', '7', '4'].map((d, i) => (
      <g key={i} transform={`translate(${22 + i * 46} ${44 + (i % 2) * 18})`}>
        <rect x={6} y={6} width={40} height={50} rx={6} fill={INK} />
        <rect width={40} height={50} rx={6} fill={[RED, BUTTER, BLUE, PAPER][i]} {...S} />
        <text x={20} y={35} textAnchor="middle" fontSize={26} fontWeight={800} fill={i === 2 || i === 0 ? PAPER : INK} fontFamily="Inter Tight, sans-serif">{d}</text>
      </g>
    ))}
  </>),
  /** A clock face: arithmetic that wraps around. */
  clock: () => svg(<>
    <circle cx={118} cy={88} r={62} fill={INK} />
    <circle cx={110} cy={80} r={62} fill={BUTTER} {...S} />
    {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * 2 * Math.PI; return <circle key={i} cx={110 + 50 * Math.sin(a)} cy={80 - 50 * Math.cos(a)} r={4} fill={INK} />; })}
    <path d="M110,80 V40 M110,80 L140,96" {...S} strokeWidth={6} />
    <circle cx={110} cy={80} r={7} fill={RED} {...S} />
  </>),
  /** A key and lock: unlocking a method. */
  key: () => svg(<>
    <circle cx={70} cy={80} r={30} fill={INK} transform="translate(6 6)" />
    <circle cx={70} cy={80} r={30} fill={BLUE} {...S} />
    <circle cx={70} cy={80} r={10} fill={PAPER} {...S} />
    <path d="M100,80 H186 M160,80 v18 M176,80 v12" {...S} strokeWidth={8} />
  </>),
  /** Müller-Lyer illusion: both shafts are exactly 120 units long. Top has outward fins, bottom inward arrowheads. */
  'muller-lyer': () => svg(<>
    <path d="M50,50 H170" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    <path d="M50,50 l-22,-20 M50,50 l-22,20 M170,50 l22,-20 M170,50 l22,20" stroke={RED} strokeWidth={6} strokeLinecap="round" />
    <path d="M50,115 H170" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    <path d="M50,115 l22,-20 M50,115 l22,20 M170,115 l-22,-20 M170,115 l-22,20" stroke={BLUE} strokeWidth={6} strokeLinecap="round" />
  </>),
  /** Ebbinghaus illusion: both red circles have radius 14. */
  ebbinghaus: () => svg(<>
    <circle cx={60} cy={80} r={14} fill={RED} />
    {Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * Math.PI * 2; return <circle key={i} cx={60 + 44 * Math.cos(a)} cy={80 + 44 * Math.sin(a)} r={20} fill="#B8B2A7" />; })}
    <circle cx={168} cy={80} r={14} fill={RED} />
    {Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; return <circle key={i} cx={168 + 24 * Math.cos(a)} cy={80 + 24 * Math.sin(a)} r={5} fill="#B8B2A7" />; })}
  </>),
};

export const hasArt = (id: string) => id in ART;
export function Art({ id, className }: { id?: string; className?: string }) {
  if (!id || !ART[id]) return null;
  return <div className={`art ${className ?? ''}`.trim()} aria-hidden="true">{ART[id]()}</div>;
}
