// The victory page. It reads a name and score from the link, tumbles in some
// drift, snaps it into a clean grid, and flies the paper plane across.
import { readVictory } from './victory.js';
import { C, drawEnemy } from './scenes.js';

const $ = selector => document.querySelector(selector);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const win = readVictory(location.hash);
addEventListener('hashchange', () => location.reload());

if (win) {
  const { name, score, date } = win;
  const node = $('[data-name]');
  node.textContent = name;
  node.style.setProperty('--letters', Math.max(name.length, 4));
  node.hidden = false;
  $('[data-title]').textContent = 'cleaned up production';
  const when = date ? ` on ${date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}` : '';
  $('[data-line]').textContent = `${score.toLocaleString('en-US')} points${when}. The Legacy Modal is closed for good.`;
  document.title = `${name} beat Drift Patrol`;
  const share = $('[data-share]');
  share.hidden = false;
  share.addEventListener('click', async () => {
    const url = location.href, status = $('.cleared__status');
    status.textContent = '';
    if (navigator.share) {
      try { return await navigator.share({ title: document.title, text: `${name} cleaned up production in Drift Patrol with ${score.toLocaleString('en-US')} points.`, url }); }
      catch (error) { if (error.name === 'AbortError') return; }
    }
    try {
      await navigator.clipboard.writeText(url);
      status.textContent = 'Link copied';
    } catch {
      // No clipboard here (an http address, or it was refused): show the link instead.
      const field = $('.cleared__link');
      field.value = url; field.hidden = false; field.focus(); field.select();
      status.textContent = 'Copy this link:';
    }
  });
}

/* ---------- Behind the words ---------- */

const canvas = $('.cleared__sky'), c = canvas.getContext('2d');
const SNAP = 1.3, SNAP_TIME = .7, END = 4.4; // seconds
let width = 0, height = 0, size = 1, pieces = [], frame = 0;
// Confetti for the moment the name lands.
const BURST = 1.75;
const confetti = win && !calm ? Array.from({ length: 130 }, () => {
  const a = -Math.PI / 2 + (Math.random() - .5) * 2.6, v = 260 + Math.random() * 620;
  return { vx: Math.cos(a) * v, vy: Math.sin(a) * v, turn: Math.random() * 6, spin: (Math.random() - .5) * 14, w: 6 + Math.random() * 8, color: [C.yellow, C.coral, C.sky, C.green, C.white][Math.floor(Math.random() * 5)] };
}) : [];
const began = performance.now();

function lay() {
  const ratio = Math.min(devicePixelRatio || 1, 2);
  width = canvas.clientWidth; height = canvas.clientHeight;
  canvas.width = width * ratio; canvas.height = height * ratio;
  c.setTransform(ratio, 0, 0, ratio, 0, 0);
  // A grid that leaves the words alone.
  const text = $('.cleared__copy').getBoundingClientRect(), top = canvas.getBoundingClientRect().top;
  const small = width < 600, across = Math.floor(width / (small ? 78 : 104)), down = Math.floor(height / (small ? 40 : 58)), old = pieces;
  size = small ? .8 : 1;
  pieces = [];
  for (let row = 0; row < down; row++) for (let col = 0; col < across; col++) {
    const x = (col + .5) * width / across, y = (row + .5) * height / down;
    const crowded = x + 48 > text.left && x - 48 < text.right && y + 20 > text.top - top && y - 20 < text.bottom - top;
    if (crowded || (y < 70 && x < 190)) continue;
    const seen = old[pieces.length];
    pieces.push({ x, y, fromX: seen?.fromX ?? Math.random() * width, fromY: seen?.fromY ?? Math.random() * height, turn: seen?.turn ?? (Math.random() - .5) * 5, scene: seen?.scene ?? Math.floor(Math.random() * 6), look: seen?.look ?? Math.floor(Math.random() * 3), wait: col * .035 + row * .02 });
  }
}

function paint(t) {
  c.clearRect(0, 0, width, height);
  for (const p of pieces) {
    const s = Math.min(Math.max((t - SNAP - p.wait) / SNAP_TIME, 0), 1), settle = 1 + 2.2 * (s - 1) ** 3 + 1.2 * (s - 1) ** 2; // overshoots a touch
    const fall = Math.min(t, SNAP + p.wait), startY = p.fromY - height * (1 - Math.min(fall / 1.1, 1)) ** 2 * 1.2;
    c.save();
    c.translate(p.fromX + (p.x - p.fromX) * settle, startY + (p.y - startY) * settle);
    c.scale(size, size);
    c.rotate((p.turn + fall * p.turn * .3) * (1 - settle));
    if (s < .6) drawEnemy(c, { role: 'small', scene: p.scene, look: p.look, age: t, x: 0, y: 0 });
    else {
      // Fixed: every one of them is now the approved button.
      c.globalAlpha = 1 - (s - .6) * 1.25;
      c.fillStyle = C.violet; c.beginPath(); c.roundRect(-34, -13, 68, 26, 7); c.fill();
      c.fillStyle = C.white; c.fillRect(-18, -1.5, 36, 3);
    }
    c.restore();
  }
  const since = t - BURST;
  if (since > 0) for (const f of confetti) {
    c.save();
    c.globalAlpha = Math.min(Math.max((END - t) * 1.2, 0), 1);
    c.translate(width / 2 + f.vx * (1 - Math.exp(-since * 1.6)) / 1.6, height * .42 + f.vy * (1 - Math.exp(-since * 1.6)) / 1.6 + 150 * since * since);
    c.rotate(f.turn + f.spin * since);
    c.fillStyle = f.color; c.fillRect(-f.w / 2, -f.w / 4, f.w, f.w / 2);
    c.restore();
  }
  // One victory lap.
  const lap = (t - 1.6) / 2.4;
  if (lap > 0 && lap < 1) {
    const at = q => [q * (width + 200) - 100, height * (.86 - .72 * q) + Math.sin(q * Math.PI * 2) * height * .1];
    c.strokeStyle = C.yellow; c.lineWidth = 3; c.lineCap = 'round'; c.setLineDash([2, 11]); c.beginPath();
    for (let q = Math.max(lap - .35, 0); q < lap; q += .01) c.lineTo(...at(q));
    c.stroke(); c.setLineDash([]);
    const [x, y] = at(lap), [nx, ny] = at(lap + .01);
    c.save(); c.translate(x, y); c.rotate(Math.atan2(ny - y, nx - x) + Math.PI / 2); c.scale(2, 2);
    c.fillStyle = C.white; c.beginPath(); c.moveTo(0, -21); c.lineTo(-19, 14); c.lineTo(-4, 9); c.lineTo(0, -21); c.lineTo(4, 9); c.lineTo(19, 14); c.fill();
    c.fillStyle = C.violet; c.beginPath(); c.moveTo(0, -21); c.lineTo(-4, 9); c.lineTo(0, 17); c.lineTo(4, 9); c.fill();
    c.restore();
  }
}

function run() {
  const t = calm ? END : (performance.now() - began) / 1000;
  paint(Math.min(t, END));
  frame = t < END ? requestAnimationFrame(run) : 0;
}
lay();
run();
new ResizeObserver(() => { lay(); if (!frame) paint(END); }).observe(canvas);
document.fonts?.ready.then(() => { lay(); if (!frame) paint(END); });
