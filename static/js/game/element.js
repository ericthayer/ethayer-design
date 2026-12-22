// Drift Patrol's screen: a full-size <dialog> with a canvas over the current
// page. Loaded by launch.js only when someone opens the game. The rules live in
// flight.js, the artwork in scenes.js.
import { WIDTH, STAGE_POINTS, GOAL, LAST_STAGE, WEAPON_TIME, createFlight, stageAt } from './flight.js';
import { C, NAMES, PICKUPS, lookColor, drawPlace, drawEnemy, drawPickup } from './scenes.js';
import { sound, soundOn, toggleSound } from './sound.js';
import { NAME_LENGTH, cleanName, victoryLink } from './victory.js';

const STYLES = '/css/drift-patrol.css';
const BEST = 'drift-patrol-high-score';
const STEP = 1 / 120;
const DRAG = 1.25; // the ship moves a little further than the finger
const KEY_SPEED = 270;
const SETTLE = 600; // ms the end screen ignores taps meant for the ship
const FONT = '"DM Sans", sans-serif';
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const goal = GOAL.toLocaleString('en-US');

const MARKUP = `
<header class="drift__head">
  <h1 class="drift__title" id="drift-title">Drift Patrol</h1>
  <p class="drift__stat"><span>Score</span> <b data-score>0</b></p>
  <p class="drift__stat"><span>Lives</span> <b data-lives></b></p>
  <button type="button" class="drift__tool" data-do="pause">Pause</button>
  <button type="button" class="drift__tool" data-do="close">Close</button>
</header>
<div class="drift__sky">
  <div class="drift__column">
    <canvas class="drift__field" tabindex="0" role="img" aria-label="A shooting game. Arrow keys fly, Space drops a cache bomb, P pauses. The ship fires by itself."></canvas>
    <button type="button" class="drift__bomb" data-bomb tabindex="-1"><span>Cache Bomb</span> <b data-bombs></b></button>
  </div>
  <section class="drift__panel" aria-labelledby="drift-heading">
    <h2 class="drift__heading" id="drift-heading" tabindex="-1"></h2>
    <p data-text></p>
    <ul class="drift__pickups" data-pickups>${Object.entries(PICKUPS).map(([kind, { name }]) => `<li><canvas width="84" height="84" data-kind="${kind}" aria-hidden="true"></canvas>${name}</li>`).join('')}</ul>
    <form class="drift__sign" data-sign>
      <label for="drift-name">Your name, for your victory page</label>
      <input id="drift-name" name="name" type="text" required maxlength="${NAME_LENGTH}" autocomplete="nickname" autocapitalize="words" spellcheck="false" enterkeyhint="done" aria-describedby="drift-name-note">
      <p id="drift-name-note">It goes in the page’s link, so anyone you share it with will see it.</p>
      <button type="submit" class="btn btn--lg">Make My Page</button>
    </form>
    <div class="button-group drift__actions">
      <button type="button" class="btn btn--lg" data-do="play"></button>
      <button type="button" class="btn btn--lg btn--secondary" data-do="easy">Play Easier</button>
      <button type="button" class="btn btn--lg btn--secondary" data-do="sound"></button>
    </div>
  </section>
</div>`;

let dialog, canvas, ctx, world, view = 'closed', mode = 'normal', scale = 1, ratio = 1;
let frame = 0, last = 0, spare = 0, travelled = 0, shake = 0, endedAt = 0, best = 0;
let sparks = [], words = [], rings = [], drag = null, banner = null, scenery = null;
const keys = new Set();
const $ = selector => dialog.querySelector(selector);
const touch = () => matchMedia('(hover: none)').matches;

/* ---------- Views: start, play, paused, end, won ---------- */

function show(next) {
  view = next;
  dialog.dataset.view = next;
  const playing = next === 'play';
  $('.drift__panel').hidden = playing;
  $('[data-do="pause"]').hidden = !playing;
  $('[data-bomb]').hidden = !playing;
  if (playing) return canvas.focus({ preventScroll: true });
  const left = GOAL - world.score;
  const [heading, text, play] = {
    start: ['Shoot down the drift', `${touch() ? 'Drag anywhere to fly. You fire by yourself. Tap Cache Bomb to clear the page.' : 'Fly with the mouse or arrow keys. You fire by yourself. Click or press Space to drop a cache bomb.'} Every ${STAGE_POINTS.toLocaleString('en-US')} points takes you somewhere new. Something old is waiting at ${goal}.`, 'Play'],
    paused: ['Paused', '', 'Resume'],
    end: ['Production has drifted', `${world.score.toLocaleString('en-US')} points, down in ${NAMES[world.stage % NAMES.length]}. ${world.score > best ? 'That’s your best yet.' : `Your best is ${best.toLocaleString('en-US')}.`} ${left > STAGE_POINTS ? `${left.toLocaleString('en-US')} to go.` : 'The Legacy Modal is still open.'}`, 'Play Again'],
    won: ['Production is clean', `You closed the Legacy Modal with ${world.score.toLocaleString('en-US')} points.`, 'Play Again'],
  }[next];
  $('.drift__heading').textContent = heading;
  $('[data-text]').textContent = text;
  $('[data-do="play"]').textContent = play;
  $('[data-do="play"]').classList.toggle('btn--secondary', next === 'won');
  $('[data-do="easy"]').hidden = next === 'paused' || next === 'won';
  $('[data-do="sound"]').hidden = next === 'won';
  $('[data-pickups]').hidden = next !== 'start' && next !== 'paused';
  $('[data-sign]').hidden = next !== 'won';
  $('[data-lives]').textContent = world.lives;
  nameSound();
  $('.drift__panel').scrollTop = 0;
  // After a round, not a button: someone still pressing Space would start another.
  $(next === 'end' || next === 'won' ? '.drift__heading' : '[data-do="play"]').focus({ preventScroll: true });
}
const nameSound = () => { $('[data-do="sound"]').textContent = `Sound: ${soundOn() ? 'On' : 'Off'}`; };

function fit() {
  const sky = $('.drift__sky');
  const w = Math.min(sky.clientWidth, sky.clientHeight * .7), h = sky.clientHeight;
  ratio = Math.min(devicePixelRatio || 1, 2.5);
  scale = w / WIDTH;
  $('.drift__column').style.width = `${w}px`;
  canvas.width = Math.round(w * ratio);
  canvas.height = Math.round(h * ratio);
  const height = h / scale;
  if (world) { world.height = height; world.move(0, 0); }
  return height;
}

/** ?stage=24 starts further in, on this machine or the local network only. */
function headStart() {
  if (!/^(localhost|127\.|10\.|192\.168\.|.*\.local$)/.test(location.hostname)) return 0;
  return Math.min(Math.max((parseInt(new URLSearchParams(location.search).get('stage'), 10) || 1) - 1, 0), LAST_STAGE) * STAGE_POINTS;
}

function begin(nextMode = mode) {
  mode = nextMode;
  sparks = []; words = []; rings = []; shake = 0; drag = null; travelled = 0; scenery = null;
  const score = headStart();
  world = createFlight(fit(), { mode, score });
  if (score) Object.assign(world, { power: 3, bombs: 3, wings: true });
  announce(world.stage);
  show('play');
  start();
}
function start() { cancelAnimationFrame(frame); last = performance.now(); spare = 0; frame = requestAnimationFrame(tick); }
function pause() {
  if (view !== 'play') return;
  cancelAnimationFrame(frame);
  keys.clear(); drag = null;
  show('paused');
}
function resume() { show('play'); start(); }

function finish() {
  try { best = Math.max(best, Number(localStorage.getItem(BEST)) || 0); } catch { /* blocked */ }
  endedAt = performance.now();
  banner = null; words = []; sparks = [];
  draw();
  show(world.won ? 'won' : 'end');
  if (world.score > best && !headStart()) {
    best = world.score;
    try { localStorage.setItem(BEST, String(best)); } catch { /* blocked */ }
  }
}

/* ---------- The loop ---------- */

function tick(now) {
  if (view !== 'play') return;
  const dt = Math.min((now - last) / 1000, .1); // a stalled tab must not skip ahead
  last = now;
  const dx = keys.has('right') - keys.has('left'), dy = keys.has('down') - keys.has('up');
  if (dx || dy) { const n = KEY_SPEED * dt / Math.hypot(dx, dy); world.move(dx * n, dy * n); }
  for (spare += dt; spare >= STEP && !world.over; spare -= STEP) { world.step(STEP); world.events.forEach(react); }
  travelled += dt * (calm.matches ? 14 : 48 + world.stage * 2);
  for (const s of sparks) { s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt; s.turn += s.spin * dt; }
  for (const w of words) { w.y -= 34 * dt; w.life -= dt; }
  for (const r of rings) r.life -= dt;
  sparks = sparks.filter(s => s.life > 0);
  words = words.filter(w => w.life > 0);
  rings = rings.filter(r => r.life > 0);
  shake = Math.max(shake - dt * 26, 0);
  if (banner && (banner.life -= dt) <= 0) banner = null;
  if (scenery && (scenery.edge += dt * world.height * 1.1) > world.height) scenery = null;
  $('[data-score]').textContent = world.score.toLocaleString('en-US');
  $('[data-lives]').textContent = world.lives;
  $('[data-bombs]').textContent = `×${world.bombs}`;
  $('[data-bomb]').classList.toggle('is-empty', !world.bombs);
  draw();
  if (world.over) return finish();
  frame = requestAnimationFrame(tick);
}

function burst(x, y, color, count, speed) {
  for (let i = 0; i < count && sparks.length < 260; i++) {
    const a = Math.random() * Math.PI * 2, v = speed * (.3 + Math.random());
    sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, size: 2 + Math.random() * 6, color, life: .3 + Math.random() * .4, turn: a, spin: 9 * (Math.random() - .5) });
  }
}
const say = (x, y, text, color = C.white) => words.push({ x: Math.min(Math.max(x, 60), WIDTH - 60), y, text, color, life: .9 });
function announce(stage) {
  banner = { title: stage === LAST_STAGE ? 'Final Stage' : `Stage ${stage + 1}`, line: stage === LAST_STAGE ? 'Something old is loading…' : NAMES[stage % NAMES.length], life: 2.2 };
}

function react({ type, x, y, role, look, points, kind, stage }) {
  sound(type);
  if (type === 'hit') burst(x, y, C.white, 1, 70);
  if (type === 'weak') burst(x, y, C.coral, 2, 140);
  if (type === 'blast') burst(x, y, '#B79AE8', 9, 130);
  if (type === 'pop') {
    const big = role === 'big';
    burst(x, y, big ? C.white : lookColor(look), big ? 40 : 12, big ? 230 : 150);
    if (big) shake = Math.max(shake, 7);
    if (points) say(x, y, `+${points}`);
  }
  if (type === 'sweep') say(x, y - 34, `Clean sweep +${points}`, C.yellow);
  if (type === 'token') { burst(x, y, PICKUPS[kind].color, 14, 130); say(x, y - 20, PICKUPS[kind].name, PICKUPS[kind].color); }
  if (type === 'life') say(x, y - 40, 'Extra life', C.green);
  if (type === 'hurt') { burst(x, y, C.cyan, 34, 220); shake = 10; }
  if (type === 'bomb') { rings.push({ x, y, life: .7, full: .7 }); say(WIDTH / 2, world.height * .4, 'Cache cleared', C.white); shake = 12; }
  if (type === 'stage') { scenery = { from: stage - 1, edge: 0 }; announce(stage); }
  if (type === 'boss') banner = { title: 'The Legacy Modal', line: 'Hit the close button', life: 3 };
  if (type === 'bossdown') { for (const color of [C.white, C.coral, C.yellow, C.cyan]) burst(x + (Math.random() - .5) * 160, y, color, 55, 330); rings.push({ x, y, life: 1.2, full: 1.2 }); shake = 16; banner = { title: 'Closed', line: 'It could be undone after all', life: 3 }; }
}

/* ---------- Drawing ---------- */

const box = (x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); };

function drawPlane(x, y, tilt, size) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size * (1 - Math.abs(tilt) * .3), size);
  ctx.rotate(tilt * .16);
  const flame = 12 + Math.sin(world.time * 60) * 4;
  ctx.fillStyle = C.yellow;
  ctx.beginPath(); ctx.moveTo(-4, 13); ctx.lineTo(0, 13 + flame); ctx.lineTo(4, 13); ctx.fill();
  // A folded paper plane: two wings and the fold.
  ctx.fillStyle = C.white;
  ctx.beginPath(); ctx.moveTo(0, -21); ctx.lineTo(-19, 14); ctx.lineTo(-4, 9); ctx.lineTo(0, -21); ctx.lineTo(4, 9); ctx.lineTo(19, 14); ctx.fill();
  ctx.fillStyle = C.violet;
  ctx.beginPath(); ctx.moveTo(0, -21); ctx.lineTo(-4, 9); ctx.lineTo(0, 17); ctx.lineTo(4, 9); ctx.fill();
  ctx.restore();
}

function drawShip() {
  const { ship, time, wings } = world;
  if (ship.safe && !calm.matches && ship.safe < 5 && Math.floor(time * 10) % 2) ctx.globalAlpha = .45;
  if (wings) for (const s of [-34, 34]) drawPlane(ship.x + s, ship.y + 12, ship.tilt, .55);
  drawPlane(ship.x, ship.y, ship.tilt, 1);
  ctx.globalAlpha = 1;
  if (ship.safe) { ctx.strokeStyle = C.cyan; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(ship.x, ship.y + 2, 26, 0, 7); ctx.stroke(); }
}

function drawBeam() {
  const { ship, power, time } = world, wide = 5 + power * 3 + Math.sin(time * 50) * 1.2;
  for (const [w, color, alpha] of [[wide * 2.4, C.yellow, .22], [wide * 1.3, C.yellow, .75], [wide * .5, C.white, 1]]) {
    ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.fillRect(ship.x - w / 2, -20, w, ship.y);
  }
  ctx.globalAlpha = 1;
}

function draw() {
  const k = scale * ratio, jolt = calm.matches ? 0 : shake, { height } = world;
  ctx.setTransform(k, 0, 0, k, (Math.random() - .5) * jolt * k, (Math.random() - .5) * jolt * k);
  // A new place slides in from the top over the last one.
  if (scenery && !calm.matches) {
    drawPlace(ctx, scenery.from, height, travelled);
    ctx.save(); ctx.beginPath(); ctx.rect(-20, -20, WIDTH + 40, scenery.edge + 20); ctx.clip();
    drawPlace(ctx, world.stage, height, travelled);
    ctx.restore();
    ctx.fillStyle = C.cyan; ctx.fillRect(-20, scenery.edge - 1, WIDTH + 40, 2);
  } else drawPlace(ctx, world.stage, height, travelled);

  if (world.weapon?.kind === 'laser' && !world.over) drawBeam();
  ctx.fillStyle = C.cyan;
  for (const s of world.shots) { box(s.x - 1.75, s.y - 8, 3.5, 15, 2); ctx.fill(); }
  world.enemies.forEach(e => drawEnemy(ctx, e));
  for (const m of world.missiles) {
    ctx.save(); ctx.translate(m.x, m.y); ctx.rotate(m.angle + Math.PI / 2);
    ctx.fillStyle = C.yellow; ctx.beginPath(); ctx.moveTo(-2.5, 7); ctx.lineTo(0, 15); ctx.lineTo(2.5, 7); ctx.fill();
    ctx.fillStyle = '#B79AE8'; ctx.beginPath(); ctx.moveTo(0, -9); ctx.lineTo(4, 7); ctx.lineTo(-4, 7); ctx.fill();
    ctx.restore();
  }
  world.tokens.forEach(t => drawPickup(ctx, t));
  if (!world.over || world.won) drawShip();
  for (const b of world.bullets) {
    ctx.fillStyle = C.coral; ctx.beginPath(); ctx.arc(b.x, b.y, 5.5, 0, 7); ctx.fill();
    ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(b.x, b.y, 2.5, 0, 7); ctx.fill();
  }
  for (const s of sparks) {
    ctx.save(); ctx.globalAlpha = Math.min(s.life * 4, 1); ctx.translate(s.x, s.y); ctx.rotate(s.turn);
    ctx.fillStyle = s.color; ctx.fillRect(-s.size / 2, -s.size / 2, s.size, s.size); ctx.restore();
  }
  for (const r of rings) {
    const p = 1 - r.life / r.full;
    ctx.globalAlpha = 1 - p; ctx.strokeStyle = C.white; ctx.lineWidth = 16 * (1 - p) + 2;
    ctx.beginPath(); ctx.arc(r.x, r.y, p * height * 1.1, 0, 7); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  drawReadouts(height);
}

function drawReadouts(height) {
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 14px ${FONT}`;
  for (const w of words) { ctx.globalAlpha = Math.min(w.life * 3, 1); ctx.fillStyle = w.color; ctx.fillText(w.text, w.x, w.y); }
  ctx.globalAlpha = 1;
  // Along the top: how far to the next stage, or what's left of the boss.
  const { boss, score, stage, weapon } = world;
  const part = boss ? boss.hp / boss.full : (score - stage * STAGE_POINTS) / STAGE_POINTS;
  ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(0, 0, WIDTH, 4);
  ctx.fillStyle = boss ? C.coral : C.cyan; ctx.fillRect(0, 0, WIDTH * Math.min(Math.max(part, 0), 1), 4);
  if (weapon) {
    ctx.textAlign = 'left'; ctx.fillStyle = PICKUPS[weapon.kind].color; ctx.font = `700 12px ${FONT}`;
    ctx.fillText(PICKUPS[weapon.kind].name, 12, height - 26);
    ctx.fillRect(12, height - 16, 96 * weapon.left / WEAPON_TIME[weapon.kind], 4);
    ctx.textAlign = 'center';
  }
  if (banner) {
    ctx.globalAlpha = Math.min(banner.life * 2, 1);
    ctx.fillStyle = C.white; ctx.font = `800 34px ${FONT}`; ctx.fillText(banner.title, WIDTH / 2, height * .4);
    ctx.fillStyle = C.yellow; ctx.font = `600 17px ${FONT}`; ctx.fillText(banner.line, WIDTH / 2, height * .4 + 30);
    ctx.globalAlpha = 1;
  }
}

/* ---------- Controls ---------- */

const KEYS = { ArrowLeft: 'left', a: 'left', ArrowRight: 'right', d: 'right', ArrowUp: 'up', w: 'up', ArrowDown: 'down', s: 'down' };
const keyOf = ({ key }) => (key.length === 1 ? key.toLowerCase() : key);
const bomb = () => { if (view === 'play') world.bomb(); };

function build() {
  dialog = document.createElement('dialog');
  dialog.className = 'drift';
  dialog.setAttribute('aria-labelledby', 'drift-title');
  dialog.innerHTML = MARKUP;
  document.body.append(dialog);
  canvas = $('.drift__field');
  ctx = canvas.getContext('2d');
  for (const icon of dialog.querySelectorAll('[data-kind]')) {
    const c = icon.getContext('2d');
    c.scale(2, 2);
    drawPickup(c, { kind: icon.dataset.kind, x: 21, y: 21, age: 0 });
  }

  dialog.addEventListener('click', event => {
    const act = event.target.closest('[data-do]')?.dataset.do;
    if (!act) return;
    if (act !== 'close' && /end|won/.test(view) && performance.now() - endedAt < SETTLE) return;
    if (act === 'close') dialog.close();
    if (act === 'pause') pause();
    if (act === 'play') view === 'paused' ? resume() : begin(view === 'start' ? 'normal' : mode);
    if (act === 'easy') begin('easy');
    if (act === 'sound') { toggleSound(); nameSound(); }
  });
  $('[data-sign]').addEventListener('submit', event => {
    event.preventDefault();
    const field = $('#drift-name');
    if (!cleanName(field.value)) { field.setCustomValidity('Use letters or numbers.'); field.reportValidity(); return; }
    location.assign(victoryLink(field.value, world.score));
  });
  $('#drift-name').addEventListener('input', event => event.target.setCustomValidity(''));

  // Escape pauses first, and closes from there.
  dialog.addEventListener('cancel', event => { if (view === 'play') { event.preventDefault(); pause(); } });
  dialog.addEventListener('close', () => { cancelAnimationFrame(frame); view = 'closed'; keys.clear(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  addEventListener('blur', () => keys.clear());
  const sky = $('.drift__sky');
  new ResizeObserver(() => { if (dialog.open && world) { fit(); if (view !== 'play') draw(); } }).observe(sky);

  // On pointerdown, not click: a second finger never makes a click.
  $('[data-bomb]').addEventListener('pointerdown', event => { event.stopPropagation(); event.preventDefault(); bomb(); });
  $('[data-bomb]').addEventListener('click', event => { if (!event.detail) bomb(); }); // assistive technology

  // Touch: the ship moves as the finger moves, from wherever it lands, so the
  // finger never has to cover the ship. Mouse: the ship goes to the cursor.
  sky.addEventListener('pointerdown', event => {
    if (view !== 'play') return;
    if (event.pointerType === 'mouse') { event.preventDefault(); return event.button === 0 ? bomb() : undefined; }
    if (drag) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
    try { sky.setPointerCapture(event.pointerId); } catch { /* already lifted */ }
  });
  sky.addEventListener('pointermove', event => {
    if (view !== 'play') return;
    if (event.pointerType === 'mouse') {
      const area = canvas.getBoundingClientRect();
      return world.move((event.clientX - area.left) / scale - world.ship.x, (event.clientY - area.top) / scale - world.ship.y);
    }
    if (drag?.id !== event.pointerId) return;
    world.move((event.clientX - drag.x) / scale * DRAG, (event.clientY - drag.y) / scale * DRAG);
    drag.x = event.clientX; drag.y = event.clientY;
  });
  for (const type of ['pointerup', 'pointercancel']) sky.addEventListener(type, event => { if (drag?.id === event.pointerId) drag = null; });
  // iOS can still bounce the page or start a text selection under touch-action.
  sky.addEventListener('touchmove', event => { if (view === 'play') event.preventDefault(); }, { passive: false });

  dialog.addEventListener('keydown', event => {
    if (event.target.matches('input')) return;
    const key = keyOf(event);
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (key === 'p' && !event.repeat) return view === 'play' ? pause() : view === 'paused' ? resume() : undefined;
    if (view !== 'play') return;
    if (key === ' ' && event.target === canvas) { event.preventDefault(); if (!event.repeat) bomb(); return; }
    if (!KEYS[key]) return;
    event.preventDefault();
    keys.add(KEYS[key]);
  });
  dialog.addEventListener('keyup', event => keys.delete(KEYS[keyOf(event)]));
}

function loadStyles() {
  return new Promise((resolve, reject) => {
    const link = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: STYLES, onload: resolve });
    link.onerror = () => { link.remove(); reject(new Error('Drift Patrol styles did not load')); };
    document.head.append(link);
  });
}

/** Opens the game. `ready` runs once everything has loaded, just before it shows. */
export async function openDriftPatrol(ready) {
  if (!dialog) {
    await loadStyles();
    if (!dialog) build();
  }
  if (dialog.open) return;
  ready?.();
  dialog.showModal();
  world = createFlight(fit(), { score: headStart() });
  world.stage = stageAt(world.score);
  banner = scenery = null; sparks = []; words = []; rings = [];
  draw();
  show('start');
}
