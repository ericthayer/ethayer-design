// Drift Patrol's world: ship, weapons, enemies, stages and scoring. No page
// access, so `node --test` can play it. Units: the field is always 360 wide;
// its height follows the screen.

export const WIDTH = 360;
export const STAGE_POINTS = 1000; // a new scene and enemy set each time
export const GOAL = 25_000;
export const LAST_STAGE = GOAL / STAGE_POINTS - 1; // the boss's stage, counted from 0
export const SCENES = 6;
export const MAX_BOMBS = 3;
export const WEAPON_TIME = { laser: 8, missiles: 10 };
const MODES = { normal: { lives: 3, pace: 1 }, easy: { lives: 5, pace: .72 } };
const TOP_POWER = 3;
const FIRE_EVERY = .12;
const SAFE_AFTER_HIT = 2.2;
const LIFE_EVERY = 5000;
const DRY_SPELL = 11; // seconds without a pickup before the next cleared wave always drops one

const ROLES = {
  small: { w: 62, h: 25, hp: 1, points: 10 },
  mid: { w: 44, h: 32, hp: 3, points: 20 },
  big: { w: 118, h: 76, hp: 16, points: 100 },
  boss: { w: 236, h: 132, hp: 1000, points: 0 },
};
const WEAK_SPOTS = [92, -92, 0, 60, -60]; // where the boss's close button jumps to

const clamp = (value, low, high) => Math.min(Math.max(value, low), high);
const triangle = t => 1 - Math.abs(((t % 2) + 2) % 2 - 1) * 2; // -1 to 1 and back

export const stageAt = score => Math.min(Math.floor(score / STAGE_POINTS), LAST_STAGE);

export function createFlight(height, { random = Math.random, mode = 'normal', score = 0 } = {}) {
  const { lives, pace } = MODES[mode];
  const world = {
    height, time: 0, score, stage: stageAt(score), lives,
    power: 1, weapon: null, wings: false, bombs: 1,
    over: false, won: false, boss: null,
    ship: { x: WIDTH / 2, y: height - 100, tilt: 0, safe: 1.5 },
    shots: [], missiles: [], bullets: [], enemies: [], tokens: [],
    events: [], // what happened this step, for effects: { type, x, y, ... }
  };
  let fireIn = 0, waveIn = 1, missileIn = 0, beamIn = 0, dry = 0, lastWave = '', groups = 0, winIn = 0, bossIn = 2.5;
  let nextLife = (Math.floor(score / LIFE_EVERY) + 1) * LIFE_EVERY;
  const waves = new Map(); // group → { left, lost }

  const between = (a, b) => a + (b - a) * random();
  const pick = list => list[Math.floor(random() * list.length)];
  const tell = (type, at, more) => world.events.push({ type, x: at.x, y: at.y, ...more });
  const speedUp = () => pace * (1 + world.stage * .045);

  /* ---------- Enemies ---------- */

  function add(role, group, delay, path, more = {}) {
    const base = ROLES[role];
    const extra = role === 'big' ? world.stage * 2.5 : role === 'mid' ? Math.floor(world.stage / 7) : role === 'small' && world.stage > 9 ? 1 : 0;
    const hp = base.hp + extra;
    const enemy = { role, group, scene: world.stage % SCENES, look: Math.floor(random() * 3), age: -delay, path, x: -99, y: -99, w: base.w, h: base.h, hp, full: hp, flash: 0, fireIn: between(.8, 3), ...more };
    world.enemies.push(enemy);
    return enemy;
  }

  const WAVES = {
    // In from one side, dipping toward you, out the other.
    swoop(group, v) {
      const side = random() < .5 ? -1 : 1, low = between(90, 190);
      for (let i = 0; i < 6; i++) add('small', group, i * .34 / v, age => ({ x: WIDTH / 2 + side * (WIDTH / 2 + 40 - 112 * v * age), y: 60 + low * Math.sin(age * .95 * v) }));
      return 6;
    },
    // A vee, straight down.
    vee(group, v) {
      const middle = between(110, WIDTH - 110);
      for (let i = -2; i <= 2; i++) add('small', group, Math.abs(i) * .28, age => ({ x: middle + i * 46 + 14 * Math.sin(age * 2), y: -20 + 100 * v * age }));
      return 5;
    },
    // Switching sides as they come.
    zigzag(group, v) {
      for (let i = 0; i < 4; i++) add('mid', group, i * .55, age => ({ x: WIDTH / 2 + 135 * triangle(age * .75), y: -20 + 80 * v * age }));
      return 4;
    },
    // Two lines crossing.
    pincer(group, v) {
      for (let i = 0; i < 8; i++) {
        const side = i % 2 ? -1 : 1;
        add('small', group, Math.floor(i / 2) * .42, age => ({ x: WIDTH / 2 + side * (WIDTH / 2 + 40 - 105 * v * age), y: (side > 0 ? 80 : 145) + 24 * Math.sin(age * 2.4) }));
      }
      return 8;
    },
    // Down, once around, and on.
    loop(group, v) {
      const x = between(50, WIDTH - 190), r = 70, fall = 170 * v, down = 190 / fall, around = 2 * Math.PI * r / fall;
      for (let i = 0; i < 6; i++) add('small', group, i * .3, age => {
        if (age < down) return { x, y: -20 + fall * age };
        if (age < down + around) { const a = Math.PI - (age - down) / around * Math.PI * 2; return { x: x + r + r * Math.cos(a), y: 170 + r * Math.sin(a) }; }
        return { x, y: 170 + fall * (age - down - around) };
      });
      return 6;
    },
    // Line up, then dive at where you are.
    dive(group, v) {
      for (let i = 0; i < 3; i++) {
        const x = 70 + i * 110, wait = 1.3 + i * .55;
        add('mid', group, i * .15, (age, enemy) => {
          if (age < wait) return { x: x + 3 * Math.sin(age * 22) * (age > wait - .5), y: -30 + 120 * (1 - Math.exp(-age * 3.5)) };
          enemy.aim ??= clamp((world.ship.x - x) / Math.max(world.ship.y - 90, 120), -.8, .8);
          const fallen = 290 * v * (age - wait);
          return { x: x + enemy.aim * fallen, y: 90 + fallen };
        });
      }
      return 3;
    },
    // Drops in, hangs around, fires at you, leaves.
    big(group) {
      const x = between(90, WIDTH - 90);
      add('big', group, 0, age => ({ x: clamp(x + 60 * Math.sin(age * .8), 66, WIDTH - 66), y: age < 9 ? -50 + 170 * (1 - Math.exp(-age * 2)) : 120 + 130 * (age - 9) }), { fireIn: 1.3 });
      return 1;
    },
  };
  const FROM_STAGE = { swoop: 0, vee: 0, zigzag: 1, big: 1, pincer: 2, loop: 3, dive: 4 };

  function sendWave() {
    const bigs = world.enemies.filter(e => e.role === 'big').length;
    const options = Object.keys(WAVES).filter(name => world.stage >= FROM_STAGE[name] && name !== lastWave
      && !(name === 'big' && (world.boss || bigs > (world.stage > 11 ? 1 : 0))));
    lastWave = pick(options);
    const group = ++groups;
    waves.set(group, { left: WAVES[lastWave](group, speedUp()), lost: false });
    waveIn = world.boss ? 6 : Math.max(2.7 - world.stage * .09, 1.05) / pace;
  }

  function sendBoss() {
    world.boss = add('boss', 0, 0, age => ({ x: WIDTH / 2 + 44 * Math.sin(age * .6), y: -80 + 220 * (1 - Math.exp(-age * 1.2)) }), { fireIn: 2.4, weak: WEAK_SPOTS[0], weakIn: 3.5, spin: 0 });
    waveIn = 7;
    tell('boss', { x: WIDTH / 2, y: 150 });
  }

  function dropFrom(at) {
    const kinds = ['laser', 'missiles', 'laser', 'missiles'];
    if (world.power < TOP_POWER) kinds.push('wide', 'wide', 'wide');
    if (!world.wings) kinds.push('wings', 'wings');
    if (world.bombs < MAX_BOMBS) kinds.push('bomb', 'bomb');
    world.tokens.push({ kind: pick(kinds), x: clamp(at.x, 24, WIDTH - 24), y: clamp(at.y, 20, world.height), age: 0 });
    dry = 0;
  }

  function leaves(enemy, killed) {
    enemy.gone = true;
    const wave = waves.get(enemy.group);
    if (!wave) return;
    wave.left--;
    if (!killed) wave.lost = true;
    if (wave.left) return;
    waves.delete(enemy.group);
    if (wave.lost) return;
    if (enemy.role === 'big' || dry > DRY_SPELL || random() < .16) dropFrom(enemy);
    if (enemy.role !== 'big') { earn(70); tell('sweep', enemy, { points: 70 }); }
  }

  /* ---------- Scoring ---------- */

  function earn(points) {
    // Only beating the boss crosses the line.
    world.score = Math.min(world.score + points, GOAL - 10);
    if (world.score >= nextLife) { nextLife += LIFE_EVERY; world.lives++; tell('life', world.ship); }
    const stage = stageAt(world.score);
    if (stage > world.stage) { world.stage = stage; tell('stage', world.ship, { stage }); }
  }

  function strike(enemy, damage, at) {
    if (enemy.gone || enemy.age < 0) return;
    if (enemy.role === 'boss') {
      const weak = Math.abs(at.x - enemy.x - enemy.weak) < 22;
      damage *= weak ? 2.5 : .5;
      if (weak) tell('weak', { x: enemy.x + enemy.weak, y: enemy.y - 50 });
    }
    enemy.hp -= damage;
    enemy.flash = .07;
    if (enemy.hp > 0) return tell('hit', at);
    if (enemy.role === 'boss') {
      enemy.gone = true;
      world.boss = null;
      world.bullets.length = 0;
      world.ship.safe = 9;
      winIn = 2.2;
      tell('bossdown', enemy);
      for (const other of world.enemies) if (!other.gone) { tell('pop', other, { role: other.role, look: other.look, points: 0 }); other.gone = true; }
      return;
    }
    const { points } = ROLES[enemy.role];
    earn(points);
    tell('pop', enemy, { role: enemy.role, look: enemy.look, points });
    leaves(enemy, true);
  }

  function shoot(from, angle, speed) {
    world.bullets.push({ x: from.x, y: from.y, vx: Math.cos(angle) * speed * pace, vy: Math.sin(angle) * speed * pace });
  }

  function hurt() {
    const { ship } = world;
    if (ship.safe) return;
    world.lives--;
    world.power = Math.max(world.power - 1, 1);
    world.wings = false;
    world.bullets.length = 0; // a breath after every hit
    ship.safe = SAFE_AFTER_HIT;
    tell('hurt', ship);
    if (!world.lives) world.over = true;
  }

  /* ---------- What the player does ---------- */

  world.move = (dx, dy) => {
    const { ship } = world;
    ship.x = clamp(ship.x + dx, 16, WIDTH - 16);
    ship.y = clamp(ship.y + dy, 60, world.height - 26);
    ship.tilt = clamp(ship.tilt + dx * .06, -1, 1);
  };

  /** Cache bomb: wipes every shot and nearly everything on the page. */
  world.bomb = () => {
    if (!world.bombs || world.over || winIn) return false;
    world.bombs--;
    world.bullets.length = 0;
    world.ship.safe = Math.max(world.ship.safe, 1);
    world.pending = [{ type: 'bomb', x: world.ship.x, y: world.ship.y }];
    for (const enemy of [...world.enemies]) if (enemy.age > 0 && enemy.y > -30) strike(enemy, enemy.role === 'boss' ? 60 : 40, { x: enemy.x + 200, y: enemy.y });
    world.pending.push(...world.events);
    return true;
  };

  /* ---------- Weapons ---------- */

  function fire(dt) {
    const { ship } = world;
    const laser = world.weapon?.kind === 'laser', missiles = world.weapon?.kind === 'missiles';
    if (world.weapon && (world.weapon.left -= dt) <= 0) world.weapon = null;
    if ((fireIn -= dt) <= 0) {
      fireIn = FIRE_EVERY;
      if (!laser) for (const s of [[0], [-1, 1], [-2, 0, 2]][world.power - 1]) world.shots.push({ x: ship.x + s * 7, y: ship.y - 16, vx: world.power === 3 ? s * 32 : 0 });
      if (world.wings) for (const s of [-34, 34]) world.shots.push({ x: ship.x + s, y: ship.y + 2, vx: 0 });
    }
    // The beam goes through everything in its column.
    if (laser && (beamIn -= dt) <= 0) {
      beamIn = .06;
      const reach = 5 + world.power * 3;
      for (const e of [...world.enemies]) if (e.y < ship.y && Math.abs(e.x - ship.x) < e.w / 2 + reach) strike(e, 1, { x: ship.x, y: e.y + e.h / 2 });
    }
    if (missiles && (missileIn -= dt) <= 0) {
      missileIn = .42;
      for (const s of [-1, 1]) world.missiles.push({ x: ship.x + s * 12, y: ship.y, angle: -Math.PI / 2 + s * .9, age: 0 });
    }
  }

  function fly(missile, dt) {
    missile.age += dt;
    let target = null, near = Infinity;
    for (const e of world.enemies) {
      if (e.gone || e.age < 0 || e.y < -10) continue;
      const d = Math.hypot(e.x - missile.x, e.y - missile.y);
      if (d < near) { near = d; target = e; }
    }
    if (target) {
      const x = target.x + (target.weak ?? 0);
      const turn = Math.atan2(target.y - missile.y, x - missile.x) - missile.angle;
      missile.angle += clamp(Math.atan2(Math.sin(turn), Math.cos(turn)), -7 * dt, 7 * dt);
    }
    missile.x += Math.cos(missile.angle) * 340 * dt;
    missile.y += Math.sin(missile.angle) * 340 * dt;
    if (target && Math.abs(target.x - missile.x) < target.w / 2 + 5 && Math.abs(target.y - missile.y) < target.h / 2 + 5) {
      missile.spent = true;
      strike(target, 4, missile);
      tell('blast', missile);
    }
  }

  function bossActs(e, dt) {
    if ((e.weakIn -= dt) <= 0) {
      e.weakIn = 3.2;
      e.weak = WEAK_SPOTS[(WEAK_SPOTS.indexOf(e.weak) + 1) % WEAK_SPOTS.length];
    }
    if (e.age < 2 || (e.fireIn -= dt) > 0) return;
    const phase = e.hp > e.full * .66 ? 0 : e.hp > e.full * .33 ? 1 : 2;
    const from = { x: e.x, y: e.y + 60 }, aim = Math.atan2(world.ship.y - from.y, world.ship.x - from.x);
    e.spin++;
    if (phase === 0 || e.spin % 4 === 0) {
      for (const a of [-.5, -.25, 0, .25, .5]) shoot(from, aim + a, 165);
      e.fireIn = 1.25;
    } else {
      // Rows with a gap that walks from side to side.
      const gap = Math.round(4 + 3 * Math.sin(e.spin * .8));
      for (let i = 0; i < 9; i++) if (Math.abs(i - gap) > 1) shoot({ x: 20 + i * 40, y: from.y }, Math.PI / 2, 130);
      e.fireIn = phase === 1 ? 1.35 : 1.05;
    }
  }

  /* ---------- One step ---------- */

  world.step = dt => {
    world.events.length = 0;
    if (world.pending) { world.events.push(...world.pending); world.pending = null; }
    if (world.over) return;
    const { ship } = world;
    world.time += dt;
    dry += dt;
    ship.safe = Math.max(ship.safe - dt, 0);
    ship.tilt *= Math.exp(-dt * 9);

    if (winIn) {
      if ((winIn -= dt) <= 0) {
        world.score = GOAL + world.lives * 500 + world.bombs * 250;
        world.over = world.won = true;
        return;
      }
    } else {
      fire(dt);
      waveIn -= dt;
      if (world.stage === LAST_STAGE && !world.boss) { if ((bossIn -= dt) <= 0) sendBoss(); }
      else {
        if (!world.enemies.length && waveIn > .5 && world.time > 3) waveIn = .5; // never an empty sky for long
        if (waveIn <= 0) sendWave();
      }
    }

    for (const s of world.shots) { s.y -= 620 * dt; s.x += s.vx * dt; }
    for (const b of world.bullets) { b.x += b.vx * dt; b.y += b.vy * dt; }
    for (const t of world.tokens) { t.age += dt; t.y += 78 * dt; }
    for (const m of world.missiles) fly(m, dt);

    for (const e of [...world.enemies]) {
      if (e.gone) continue;
      e.age += dt;
      e.flash = Math.max(e.flash - dt, 0);
      if (e.age < 0) continue;
      Object.assign(e, e.path(e.age, e));
      if (e.y > world.height + 50 || (e.age > 1.5 && (e.x < -60 || e.x > WIDTH + 60))) { leaves(e, false); continue; }
      if (e.role === 'boss') bossActs(e, dt);
      else if (e.y > 0 && e.y < world.height * .6 && (e.fireIn -= dt) <= 0) {
        const aim = Math.atan2(ship.y - e.y, ship.x - e.x), speed = 125 + world.stage * 6;
        if (e.role === 'big') {
          e.fireIn = Math.max(1.5 - world.stage * .025, .95);
          for (const a of world.stage > 5 ? [-.4, -.2, 0, .2, .4] : [-.25, 0, .25]) shoot({ x: e.x, y: e.y + 30 }, aim + a, speed);
        } else {
          e.fireIn = between(3, 7) * Math.max(1 - world.stage * .035, .3);
          if (world.stage) shoot(e, aim, speed);
        }
      }
      for (const s of world.shots) {
        if (s.spent || Math.abs(s.x - e.x) > e.w / 2 + 3 || Math.abs(s.y - e.y) > e.h / 2 + 8) continue;
        s.spent = true;
        strike(e, 1, s);
        if (e.gone) break;
      }
      if (!e.gone && !ship.safe && Math.abs(ship.x - e.x) < e.w / 2 + 6 && Math.abs(ship.y - e.y) < e.h / 2 + 7) {
        hurt();
        if (e.role === 'small' || e.role === 'mid') { tell('pop', e, { role: e.role, look: e.look, points: 0 }); leaves(e, false); }
      }
    }
    if (!ship.safe && world.bullets.some(b => Math.hypot(b.x - ship.x, b.y - ship.y) < 10.5)) hurt();
    for (const t of world.tokens) {
      if (Math.hypot(t.x - ship.x, t.y - ship.y) > 34) continue;
      t.gone = true;
      if (t.kind === 'wide') world.power = Math.min(world.power + 1, TOP_POWER);
      else if (t.kind === 'wings') world.wings = true;
      else if (t.kind === 'bomb') world.bombs = Math.min(world.bombs + 1, MAX_BOMBS);
      else world.weapon = { kind: t.kind, left: WEAPON_TIME[t.kind] };
      tell('token', t, { kind: t.kind });
    }

    const inside = o => o.x > -14 && o.x < WIDTH + 14 && o.y > -20 && o.y < world.height + 14;
    world.shots = world.shots.filter(s => !s.spent && s.y > -20);
    world.missiles = world.missiles.filter(m => !m.spent && m.age < 4 && inside(m));
    world.bullets = world.bullets.filter(inside);
    world.enemies = world.enemies.filter(e => !e.gone);
    world.tokens = world.tokens.filter(t => !t.gone && t.y < world.height + 20);
  };

  return world;
}
