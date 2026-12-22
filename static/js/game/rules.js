// Drift Patrol's rules: what gets dealt, how fast, and how it scores.
// No page access, so `node --test` covers all of it (scripts/drift-patrol.test.mjs).

export const DURATION = 60_000; // ms, a timed round
export const UNTIMED_COUNT = 20; // components in a No Timer round

/** The approved button. Everything dealt is this, or this with one thing wrong. */
export const APPROVED = Object.freeze({ color: 'violet', corners: 'rounded', padding: 'regular', weight: 'semibold' });

// Wrong values, and when each kind of drift starts to appear. Easiest to see first.
// Wrong colors differ from violet in lightness too, never in hue alone.
const DRIFT = [
  { kind: 'color', from: 0, values: ['amber', 'sky', 'coral'] },
  { kind: 'corners', from: 15_000, values: ['square', 'pill'] },
  { kind: 'padding', from: 30_000, values: ['tight', 'wide'] },
  { kind: 'weight', from: 45_000, values: ['light', 'black'] },
];
const DRIFT_RATE = 0.4;
const MAX_CORRECT_IN_A_ROW = 4;

const between = (start, end, ms) => start + (end - start) * Math.min(Math.max(ms / DURATION, 0), 1);
const pick = (list, random) => list[Math.floor(random() * list.length)];

/** Kinds of drift in play at this point in the round. */
export const kindsAt = ms => DRIFT.filter(({ from }) => ms >= from).map(({ kind }) => kind);
/** Time a component takes to cross the stage. */
export const crossingAt = ms => between(6000, 3600, ms);
/** Time between one component and the next. */
export const gapAt = ms => between(1150, 680, ms);

/** Deals components, never leaving the player long without something to catch. */
export function createDealer(random = Math.random) {
  let correctInARow = 0;
  return {
    next(ms) {
      if (correctInARow < MAX_CORRECT_IN_A_ROW && random() >= DRIFT_RATE) {
        correctInARow++;
        return { drift: null, props: { ...APPROVED } };
      }
      correctInARow = 0;
      const { kind, values } = pick(DRIFT.filter(({ from }) => ms >= from), random);
      return { drift: kind, props: { ...APPROVED, [kind]: pick(values, random) } };
    },
  };
}

export const newScore = () => ({ points: 0, run: 0, bestRun: 0, caught: 0, shipped: 0, falseAlarms: 0 });

/**
 * Scores one component, flagged or left to ship.
 * A catch earns 10, plus 2 for each catch in a row just before it, up to 20.
 */
export function judge(score, { drift }, flagged) {
  if (drift && flagged) {
    const points = Math.min(10 + 2 * score.run, 20);
    const run = score.run + 1;
    return {
      result: 'caught',
      points,
      score: { ...score, points: score.points + points, run, bestRun: Math.max(score.bestRun, run), caught: score.caught + 1 },
    };
  }
  if (flagged) {
    return {
      result: 'false-alarm',
      points: -5,
      score: { ...score, points: Math.max(score.points - 5, 0), run: 0, falseAlarms: score.falseAlarms + 1 },
    };
  }
  if (drift) return { result: 'shipped', points: 0, score: { ...score, run: 0, shipped: score.shipped + 1 } };
  return { result: 'correct', points: 0, score };
}

/** "Color violet, corners rounded, …" for screen readers. */
export function describe(props) {
  const text = Object.keys(APPROVED).map(key => `${key} ${props[key]}`).join(', ');
  return text[0].toUpperCase() + text.slice(1);
}
