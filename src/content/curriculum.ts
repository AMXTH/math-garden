import type { Course, Track } from './types';

type C = Omit<Course, 'trackId' | 'lessonIds' | 'status'> & { lessonIds?: string[]; status?: Course['status'] };
const track = (id: string, title: string, blurb: string, color: string, courses: C[]): Track => ({
  id, title, blurb, color,
  courses: courses.map((c) => ({ trackId: id, lessonIds: [], status: c.lessonIds?.length ? 'ready' : 'soon', ...c } as Course)),
});

/** The whole map. Courses without lessons are shown as "coming soon". Lesson ids are filled from the registry. */
export const TRACKS: Track[] = [
  track('number', 'Foundations of Number', 'What numbers are and how they behave.', 'var(--butter)', [
    { id: 'number-1', title: 'Place Value & Operations', blurb: 'Why 4738 means what it means, and what + − × ÷ really do.', prereqs: [], lessonIds: ['n1-place-value', 'n1-multiplication-area', 'n1-division-sharing'] },
    { id: 'dr-intro', title: 'Meet the Digital Root', blurb: 'A tiny ritual hiding a big pattern: add the digits, and keep going.', prereqs: [], lessonIds: ['dr1-meet-the-digital-root', 'dr2-the-nine-trick', 'dr3-the-table', 'dr4-symmetry'] },
    { id: 'number-2', title: 'Negative Numbers', blurb: 'Numbers below zero, zero as balance, and why minus times minus is plus.', prereqs: ['number-1'], lessonIds: ['n2-below-zero', 'n2-zero-balance', 'n2-signs'] },
  ]),
  track('fractions', 'Fractions, Ratios & Percent', 'Parts of a whole — where it all starts to click.', 'var(--signal)', [
    { id: 'fractions-1', title: 'What a Fraction Is', blurb: 'Pieces, names for pieces, and comparing them.', prereqs: [], lessonIds: ['f1-what-is-a-fraction', 'f1-equal-shares', 'f1-number-line', 'f1-comparing', 'f1-bigger-than-one', 'f1-checkpoint'] },
    { id: 'fractions-2', title: 'Fractions in Action', blurb: 'Adding, subtracting, multiplying and dividing fractions — and seeing why it works.', prereqs: ['fractions-1'], lessonIds: ['f2-adding-same', 'f2-adding-different', 'f2-subtracting', 'f2-multiplying', 'f2-dividing', 'f2-checkpoint'] },
    { id: 'fractions-3', title: 'Decimals, Percent & Ratio', blurb: 'The same idea in three outfits, and the art of proportion.', prereqs: ['fractions-1'], lessonIds: ['f3-decimals', 'f3-percent', 'f3-ratios', 'f3-proportion', 'f3-checkpoint'] },
  ]),
  track('language', 'The Language of Math', 'Translating what you sense into how mathematicians write it.', 'var(--lilac)', [
    { id: 'language-1', title: 'Reading Math', blurb: 'Letters that stand for numbers, and what = really promises.', prereqs: [], lessonIds: ['l1-symbols', 'l1-letters', 'l1-expressions', 'l1-order', 'l1-equals'] },
    { id: 'language-2', title: 'Functions & Notation', blurb: 'f(x), machines that turn inputs into outputs.', prereqs: ['language-1'] },
    { id: 'language-3', title: 'Sets, Sums & Symbols', blurb: '∈, Σ, ∀, ∃ — the alphabet of higher math.', prereqs: ['language-2'] },
  ]),
  track('powers', 'Exponents & Roots', 'Repeated multiplication and how to undo it.', 'var(--sage)', [
    { id: 'powers-1', title: 'Powers', blurb: 'Squares, cubes and the rules of exponents.', prereqs: ['language-1'], lessonIds: ['p1-repeated', 'p1-rules', 'p1-zero-negative'] },
    { id: 'powers-2', title: 'Roots & Irrational Numbers', blurb: '√2, and numbers that never end.', prereqs: ['powers-1'] },
    { id: 'powers-3', title: 'Scientific Notation', blurb: 'Writing the size of atoms and galaxies.', prereqs: ['powers-1', 'fractions-3'] },
  ]),
  track('algebra1', 'Algebra 1', 'Solving for the unknown.', 'var(--cobalt)', [
    { id: 'algebra-1', title: 'Equations as Balance', blurb: 'Keep both sides level and the unknown reveals itself.', prereqs: ['language-1'], lessonIds: ['a1-balance', 'a1-two-step', 'a1-checking', 'a1-stories'] },
    { id: 'algebra-1b', title: 'Inequalities', blurb: 'When the scale is allowed to tip.', prereqs: ['algebra-1'] },
    { id: 'algebra-1c', title: 'Lines & Slope', blurb: 'Graphing y = mx + b and what steepness means.', prereqs: ['algebra-1'] },
    { id: 'algebra-1d', title: 'Systems of Equations', blurb: 'Two unknowns, two clues.', prereqs: ['algebra-1c'] },
  ]),
  track('algebra2', 'Algebra 2', 'Curves, polynomials and growth.', 'var(--cobalt)', [
    { id: 'algebra-2a', title: 'Quadratics', blurb: 'Parabolas, factoring and completing the square.', prereqs: ['algebra-1c', 'powers-1'] },
    { id: 'algebra-2b', title: 'Polynomials', blurb: 'Building and breaking apart expressions.', prereqs: ['algebra-2a'] },
    { id: 'algebra-2c', title: 'Exponentials & Logarithms', blurb: 'Doubling, halving, and the number e.', prereqs: ['algebra-2a', 'powers-2'] },
  ]),
  track('precalc', 'Precalculus (Algebra 3)', 'Functions in depth — the runway to calculus.', 'var(--lilac)', [
    { id: 'precalc-1', title: 'Functions in Depth', blurb: 'Transformations, inverses and composition.', prereqs: ['algebra-2b', 'language-2'] },
    { id: 'precalc-2', title: 'Sequences & Series', blurb: 'Patterns that go on forever, and their sums.', prereqs: ['precalc-1'] },
    { id: 'precalc-3', title: 'Complex Numbers', blurb: 'The square root of −1 and rotations.', prereqs: ['algebra-2a'] },
    { id: 'precalc-4', title: 'Vectors', blurb: 'Arrows with size and direction.', prereqs: ['precalc-1'] },
  ]),
  track('geometry', 'Geometry', 'Shape, space and proof.', 'var(--sage)', [
    { id: 'geometry-1', title: 'Shapes & Angles', blurb: 'Lines, angles and polygons.', prereqs: [] },
    { id: 'geometry-2', title: 'Area & Volume', blurb: 'Measuring flat and solid space.', prereqs: ['geometry-1', 'fractions-2'] },
    { id: 'geometry-3', title: 'Pythagoras', blurb: 'a² + b² = c², seen with squares.', prereqs: ['geometry-2', 'powers-1'] },
    { id: 'geometry-4', title: 'Circles & π', blurb: 'Why every circle hides the same number.', prereqs: ['geometry-2'] },
    { id: 'geometry-5', title: 'Coordinate Geometry', blurb: 'Shapes on a grid.', prereqs: ['geometry-3', 'algebra-1c'] },
    { id: 'geometry-6', title: 'Proof', blurb: 'Making an argument airtight.', prereqs: ['geometry-1', 'logic-1'] },
  ]),
  track('trig', 'Trigonometry', 'Circles, triangles and waves.', 'var(--butter)', [
    { id: 'trig-1', title: 'The Unit Circle', blurb: 'Angles as positions on a circle.', prereqs: ['geometry-4', 'geometry-3'] },
    { id: 'trig-2', title: 'Sine & Cosine as Motion', blurb: 'A point going round, seen from the side.', prereqs: ['trig-1'] },
    { id: 'trig-3', title: 'Identities', blurb: 'Relationships that are always true.', prereqs: ['trig-2'] },
    { id: 'trig-4', title: 'Waves', blurb: 'Sound, light and oscillation.', prereqs: ['trig-2'] },
  ]),
  track('calculus', 'Calculus', 'The mathematics of change — the language of physics.', 'var(--signal)', [
    { id: 'calc-1', title: 'Limits: Zooming In', blurb: 'What a value is heading towards.', prereqs: ['precalc-1'] },
    { id: 'calc-2', title: 'Derivatives', blurb: 'Rate of change and the slope of a curve.', prereqs: ['calc-1'] },
    { id: 'calc-3', title: 'Integrals', blurb: 'Adding up infinitely many slivers.', prereqs: ['calc-2'] },
    { id: 'calc-4', title: 'The Fundamental Theorem', blurb: 'Why slopes and areas undo each other.', prereqs: ['calc-3'] },
    { id: 'calc-5', title: 'Calculus in Motion', blurb: 'Position, velocity, acceleration — the bridge to physics.', prereqs: ['calc-4'] },
    { id: 'calc-6', title: 'Infinite Series', blurb: 'Functions built from endless sums.', prereqs: ['calc-4', 'precalc-2'] },
  ]),
  track('dr', 'Digital Roots & Modular Arithmetic', 'The return of the digital root — now with the reasons why.', 'var(--ink)', [
    { id: 'dr-mod', title: 'Clock Arithmetic', blurb: 'Casting out nines, remainders and the mod-9 clock.', prereqs: ['dr-intro', 'language-1'], lessonIds: ['dm1-casting-out-nines', 'dm2-clocks', 'dm3-why-it-works', 'dm4-orbits'] },
    { id: 'dr-patterns', title: 'Patterns & Proofs', blurb: 'Circles, Fibonacci and Kaprekar — explored, then proved.', prereqs: ['dr-mod'], lessonIds: ['dp1-circles', 'dp2-fibonacci', 'dp3-kaprekar'] },
    { id: 'dr-reflections', title: 'Reflections', blurb: 'Mirror pairs, other bases, halving, primes and Fibonacci on a circle.', prereqs: ['dr-mod'], lessonIds: ['rf1-reflected-table', 'rf2-other-bases', 'rf3-halving-primes', 'rf4-fibonacci-circle'] },
    { id: 'dr-kaprekar', title: 'Kaprekar’s Attractors', blurb: 'Resting points and loops: the center nine, 6174, and the attractor atlas.', prereqs: ['dr-patterns'], lessonIds: ['kp1-every-width-loops', 'kp2-center-nine', 'kp3-four-digits', 'kp4-always-nine', 'kp5-atlas'] },
    { id: 'dr-groups', title: 'Groups', blurb: 'The structure behind the patterns: Z/9Z and cyclic groups.', prereqs: ['dr-patterns', 'logic-1'] },
    { id: 'dr-bases', title: 'Other Bases', blurb: 'In base b, the digital root lives mod b − 1.', prereqs: ['dr-mod', 'powers-1'] },
  ]),
  track('numtheory', 'Number Theory', 'The deep life of whole numbers.', 'var(--lilac)', [
    { id: 'nt-1', title: 'Primes', blurb: 'The atoms of arithmetic.', prereqs: ['number-1'] },
    { id: 'nt-2', title: 'GCD & Euclid', blurb: 'An algorithm older than 2000 years.', prereqs: ['nt-1'] },
    { id: 'nt-3', title: 'Unique Factorization', blurb: 'Why every number has one prime recipe.', prereqs: ['nt-2'] },
    { id: 'nt-4', title: 'Congruences', blurb: 'Solving equations on a clock.', prereqs: ['dr-mod', 'nt-2'] },
    { id: 'nt-5', title: 'Fermat & Euler', blurb: 'Powers on a clock, and the totient function.', prereqs: ['nt-4', 'powers-1'] },
  ]),
  track('logic', 'Logic & Proof', 'How mathematicians know things for sure.', 'var(--sage)', [
    { id: 'logic-1', title: 'Statements & Implication', blurb: 'If–then, and, or, not.', prereqs: ['language-1'] },
    { id: 'logic-2', title: 'Proof Techniques', blurb: 'Direct proof, contradiction, contrapositive.', prereqs: ['logic-1'] },
    { id: 'logic-3', title: 'Induction', blurb: 'Dominoes that prove infinitely many things.', prereqs: ['logic-2'] },
  ]),
  track('beyond', 'Beyond', 'Where the road keeps going.', 'var(--butter)', [
    { id: 'beyond-1', title: 'Linear Algebra', blurb: 'Vectors, matrices and transformations.', prereqs: ['precalc-4'] },
    { id: 'beyond-2', title: 'Probability & Statistics', blurb: 'Reasoning about chance and data.', prereqs: ['fractions-3'] },
    { id: 'beyond-3', title: 'Differential Equations', blurb: 'Equations about change itself.', prereqs: ['calc-5'] },
    { id: 'beyond-4', title: 'Math for Physics', blurb: 'Vectors and calculus at work in the real world.', prereqs: ['calc-5', 'precalc-4'] },
  ]),
];
