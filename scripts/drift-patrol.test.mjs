import test from 'node:test';
import assert from 'node:assert/strict';
import { GOAL, LAST_STAGE, MAX_BOMBS, WIDTH, createFlight, stageAt } from '../static/js/game/flight.js';
import { NAME_LENGTH, cleanName, readVictory, victoryLink } from '../static/js/game/victory.js';

/** A repeatable stand-in for Math.random. */
const seeded = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const flight = (options = {}) => createFlight(620, { random: seeded(7), ...options });
const run = (world, seconds, each = () => {}) => {
  const seen = [];
  for (let t = 0; t < seconds && !world.over; t += 1 / 60) { each(world); world.step(1 / 60); seen.push(...world.events.map(e => ({ ...e }))); }
  return seen;
};
/** Keeps the ship out of harm's way, so a test is about one thing. */
const safe = world => { world.ship.safe = 5; };
const enemy = (more = {}) => ({ role: 'small', group: -1, scene: 0, look: 0, age: 1, path: () => ({}), x: 180, y: 200, w: 62, h: 25, hp: 1, full: 1, flash: 0, fireIn: 99, ...more });

test('every thousand points opens the next stage', () => {
  assert.deepEqual([0, 999, 1000, 23999, 24000, 99999].map(stageAt), [0, 0, 1, 23, LAST_STAGE, LAST_STAGE]);
  const world = flight({ score: 990 });
  world.enemies.push(enemy());
  world.ship.x = 180;
  assert.ok(run(world, 1, safe).some(e => e.type === 'stage' && e.stage === 1));
});

test('three hits end the round, and each one costs an upgrade', () => {
  const world = flight();
  Object.assign(world, { power: 3, wings: true });
  world.ship.safe = 0;
  world.bullets.push({ x: world.ship.x, y: world.ship.y, vx: 0, vy: 0 });
  world.step(1 / 60);
  assert.deepEqual([world.lives, world.power, world.wings], [2, 2, false]);
  run(world, 200);
  assert.ok(world.over && !world.won);
});

test('a cache bomb clears shots and enemies, and runs out', () => {
  const world = flight();
  world.enemies.push(enemy(), enemy({ role: 'big', hp: 30, full: 30, w: 118, h: 76 }));
  world.bullets.push({ x: 10, y: 10, vx: 0, vy: 0 });
  assert.equal(world.bomb(), true);
  world.step(1 / 60);
  assert.equal(world.enemies.length + world.bullets.length, 0);
  assert.equal(world.score, 110);
  assert.equal(world.bomb(), false);
});

test('missiles find an enemy the ship is nowhere near', () => {
  const world = flight();
  world.weapon = { kind: 'missiles', left: 5 };
  world.move(-200, 0);
  world.enemies.push(enemy({ x: 330, y: 120, hp: 4, full: 4 }));
  assert.ok(run(world, 3, w => { safe(w); w.shots.length = 0; }).some(e => e.type === 'blast'));
});

test('the laser goes through everything in line', () => {
  const world = flight();
  world.weapon = { kind: 'laser', left: 5 };
  world.enemies.push(enemy({ y: 300 }), enemy({ y: 200 }), enemy({ y: 100 }));
  world.step(1 / 60);
  assert.equal(world.enemies.length, 0);
});

test('pickups never exceed their limits', () => {
  const world = flight();
  for (let i = 0; i < 6; i++) for (const kind of ['bomb', 'wide']) world.tokens.push({ kind, x: world.ship.x, y: world.ship.y, age: 0 });
  world.step(1 / 60);
  assert.deepEqual([world.bombs, world.power], [MAX_BOMBS, 3]);
});

test('only closing the Legacy Modal reaches the goal', () => {
  const world = flight({ score: GOAL - 20 });
  Object.assign(world, { power: 3 });
  run(world, 4, safe);
  assert.ok(world.boss);
  assert.ok(world.score < GOAL);
  run(world, 90, w => { safe(w); if (w.boss) w.move(w.boss.x + w.boss.weak - w.ship.x, 0); });
  assert.ok(world.won);
  assert.ok(world.score >= GOAL);
});

test('nothing leaves the field or breaks over a long round', () => {
  for (let seed = 1; seed <= 12; seed++) {
    const world = createFlight(620, { random: seeded(seed) });
    run(world, 240, w => { safe(w); w.move(Math.sin(w.time * 1.7) * 5, 0); });
    assert.ok(world.ship.x >= 0 && world.ship.x <= WIDTH);
    assert.ok(Number.isInteger(world.score) && world.score > 1000);
    assert.ok(world.enemies.length < 60 && world.bullets.length < 200);
  }
});

test('a victory link carries the name and score, safely', () => {
  const link = victoryLink('  Zoë  O’Neil ', 26750, new Date(2026, 11, 21));
  assert.match(link, /^\/drift-patrol\/#/);
  assert.deepEqual(readVictory(link.slice(link.indexOf('#'))), { name: 'Zoë O’Neil', score: 26750, date: new Date(2026, 11, 21) });
  assert.equal(cleanName('<b>Ada</b> http://x.io'), 'bAdab httpx.io');
  assert.equal(cleanName('x'.repeat(99)).length, NAME_LENGTH);
  for (const bad of ['', '#', '#name=Ada', '#name=Ada&score=100', '#name=Ada&score=9e9', '#name=%3C%3E&score=25000']) assert.equal(readVictory(bad), null);
  assert.equal(readVictory('#name=Ada&score=25000&date=2026-02-31').date, null);
});
