import test from 'node:test';
import assert from 'node:assert/strict';
import {
  APPROVED, DURATION, UNTIMED_COUNT, kindsAt, crossingAt, gapAt, createDealer, newScore, judge, describe,
} from '../static/js/game/rules.js';

const ok = { drift: null, props: APPROVED };
const drifted = { drift: 'color', props: { ...APPROVED, color: 'amber' } };
/** A repeatable stand-in for Math.random. */
const seeded = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const play = moves => moves.reduce((score, [part, flagged]) => judge(score, part, flagged).score, newScore());

test('catches in a row earn more, up to 20 each', () => {
  let score = newScore();
  const earned = Array.from({ length: 7 }, () => {
    const outcome = judge(score, drifted, true);
    score = outcome.score;
    return outcome.points;
  });
  assert.deepEqual(earned, [10, 12, 14, 16, 18, 20, 20]);
  assert.equal(score.points, 110);
  assert.equal(score.caught, 7);
  assert.equal(score.bestRun, 7);
});

test('a wrong tap costs 5, ends the run and never goes below zero', () => {
  const first = judge(newScore(), ok, true);
  assert.equal(first.result, 'false-alarm');
  assert.equal(first.score.points, 0);
  const score = play([[drifted, true], [drifted, true], [ok, true]]);
  assert.deepEqual([score.points, score.run, score.bestRun, score.falseAlarms], [17, 0, 2, 1]);
});

test('shipped drift costs nothing but ends the run', () => {
  const score = play([[drifted, true], [drifted, false], [drifted, true]]);
  assert.deepEqual([score.points, score.shipped, score.run], [20, 1, 1]);
});

test('leaving a correct component alone changes nothing', () => {
  const before = play([[drifted, true]]);
  const { score, result, points } = judge(before, ok, false);
  assert.equal(result, 'correct');
  assert.equal(points, 0);
  assert.deepEqual(score, before);
});

test('drift gets subtler and the pace rises', () => {
  assert.deepEqual(kindsAt(0), ['color']);
  assert.deepEqual(kindsAt(14_999), ['color']);
  assert.deepEqual(kindsAt(15_000), ['color', 'corners']);
  assert.deepEqual(kindsAt(30_000), ['color', 'corners', 'padding']);
  assert.deepEqual(kindsAt(45_000), ['color', 'corners', 'padding', 'weight']);
  for (let ms = 1000; ms <= DURATION; ms += 1000) {
    assert.ok(crossingAt(ms) < crossingAt(ms - 1000));
    assert.ok(gapAt(ms) < gapAt(ms - 1000));
  }
  assert.ok(crossingAt(DURATION * 2) === crossingAt(DURATION), 'no faster after the end');
});

test('a drifted component differs from the approved one in exactly one way', () => {
  const dealer = createDealer(seeded(7));
  const seen = new Set();
  for (let i = 0; i < 5000; i++) {
    const { drift, props } = dealer.next((i % 60) * 1000);
    const changed = Object.keys(APPROVED).filter(key => props[key] !== APPROVED[key]);
    assert.deepEqual(changed, drift ? [drift] : []);
    if (drift) seen.add(drift);
  }
  assert.deepEqual([...seen].sort(), ['color', 'corners', 'padding', 'weight']);
});

test('there is always something to catch soon', () => {
  for (const random of [() => 0.999, seeded(3)]) {
    const dealer = createDealer(random);
    let since = 0;
    for (let i = 0; i < 1000; i++) {
      since = dealer.next(0).drift ? 0 : since + 1;
      assert.ok(since <= 4);
    }
  }
});

test('components can be described in words', () => {
  assert.equal(describe(APPROVED), 'Color violet, corners rounded, padding regular, weight semibold');
  assert.equal(UNTIMED_COUNT, 20);
});
