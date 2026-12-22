// What each stage looks like: six places seen from above, each with its own
// enemies. Everything is drawn in the 360-wide units of flight.js.
import { WIDTH, SCENES } from './flight.js';

export const C = { navy: '#171C29', white: '#fff', ink: '#111', violet: '#8B5FC7', cyan: '#5FB8C9', yellow: '#F8B800', coral: '#FF6B4A', sky: '#29ABE2', green: '#5CC48D', gray: '#8A93A6' };
const LOOKS = [C.yellow, C.coral, C.sky];
export const lookColor = look => LOOKS[look] ?? C.white;
export const NAMES = ['Foothills', 'City Grid', 'Harbor', 'Motherboard', 'Night Shift', 'Wireframe'];
// ground, raised shapes, lines. Five sets over six scenes, so a repeat visit looks different.
const TINTS = [
  ['#171C29', '#1E2638', '#3A4A6B'],
  ['#10262B', '#16343A', '#2F636C'],
  ['#271A33', '#33223F', '#614678'],
  ['#152620', '#1D352C', '#3C6656'],
  ['#2E1A1F', '#3C232A', '#77474F'],
];
const FONT = '"DM Sans", sans-serif';

const box = (c, x, y, w, h, r = 0) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
const disc = (c, x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, 7); };
const path = (c, ...points) => { c.beginPath(); points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); };
const text = (c, words, x, y, size, weight = 700, font = FONT) => { c.font = `${weight} ${size}px ${font}`; c.fillText(words, x, y); };

/* ---------- Places. Each draws one tile, `tall` high, at 0,0. ---------- */

const PLACES = [
  { tall: 620, draw(c, land) {
    for (const [cx, cy, size, seed] of [[60, 110, 92, 1], [310, 300, 120, 2], [90, 480, 80, 3]]) for (let ring = 0; ring < 5; ring++) {
      const r = size * (1 - ring * .19);
      c.beginPath();
      for (let i = 0; i <= 40; i++) {
        const a = i / 40 * Math.PI * 2, d = r * (1 + .13 * Math.sin(a * 3 + seed) + .08 * Math.sin(a * 5 + seed * 2));
        c.lineTo(cx + Math.cos(a) * d, cy + Math.sin(a) * d * .85);
      }
      if (!ring) { c.fillStyle = land; c.fill(); }
      c.stroke();
    }
  } },
  { tall: 480, draw(c, land) {
    c.fillStyle = land;
    for (const [x, y, w, h] of [[-10, 10, 90, 100], [104, 10, 70, 46], [104, 66, 70, 44], [198, 10, 76, 100], [298, 10, 80, 100], [-10, 134, 90, 70], [104, 134, 170, 70], [298, 134, 80, 150], [-10, 228, 90, 110], [104, 228, 70, 56], [198, 228, 76, 56], [104, 308, 170, 30], [298, 308, 80, 30], [-10, 362, 184, 100], [198, 362, 76, 100], [298, 362, 80, 100]]) {
      box(c, x, y, w, h, 3); c.fill(); c.stroke();
      if (w > 60 && h > 60) { box(c, x + 12, y + 12, w - 24, h - 24, 2); c.stroke(); }
    }
    c.setLineDash([9, 9]);
    for (const y of [122, 350]) { path(c, [0, y], [WIDTH, y]); c.stroke(); }
    path(c, [186, 0], [186, 480]); c.stroke();
    c.setLineDash([]);
  } },
  { tall: 540, draw(c, land) {
    for (let row = 0; row < 18; row++) for (let i = 0; i < 4; i++) {
      const x = i * 104 + (row % 2) * 52 - 30, y = row * 30 + 15;
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 14, y - 9, x + 28, y); c.quadraticCurveTo(x + 42, y + 9, x + 56, y); c.stroke();
    }
    c.fillStyle = land;
    c.beginPath(); c.ellipse(330, 130, 78, 100, .3, 0, 7); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(334, 130, 52, 70, .3, 0, 7); c.stroke();
    c.beginPath(); c.ellipse(20, 400, 66, 50, -.3, 0, 7); c.fill(); c.stroke();
    for (const [x, y, s] of [[120, 90, 1], [236, 330, 1.3], [140, 470, .8]]) {
      path(c, [x, y - 24 * s], [x + 11 * s, y], [x + 7 * s, y + 20 * s], [x - 7 * s, y + 20 * s], [x - 11 * s, y], [x, y - 24 * s]); c.fill(); c.stroke();
      path(c, [x, y - 12 * s], [x + 20 * s, y + 10 * s], [x, y + 8 * s], [x, y - 12 * s]); c.stroke();
    }
  } },
  { tall: 440, draw(c, land) {
    for (const points of [[[30, 0], [30, 90], [80, 140], [80, 440]], [[50, 0], [50, 80], [100, 130], [100, 210]], [[330, 0], [330, 180], [290, 220], [290, 440]], [[310, 0], [310, 170], [270, 210], [270, 300]], [[0, 330], [60, 330]], [[360, 90], [340, 90]], [[180, 0], [180, 60]], [[180, 180], [180, 440]], [[120, 120], [0, 120]], [[240, 120], [360, 40]]]) {
      path(c, ...points); c.stroke();
      const [x, y] = points.at(-1); disc(c, x, y, 3.5); c.stroke();
    }
    c.fillStyle = land;
    for (const [x, y, w, h] of [[120, 60, 120, 120], [120, 300, 40, 70], [205, 330, 50, 50]]) {
      for (let i = 10; i < h; i += 14) { path(c, [x - 8, y + i], [x + w + 8, y + i]); c.stroke(); }
      box(c, x, y, w, h, 4); c.fill(); c.stroke();
      box(c, x + 9, y + 9, w - 18, h - 18, 2); c.stroke();
    }
  } },
  { tall: 700, draw(c, land, line) {
    c.fillStyle = land;
    disc(c, 288, 170, 62); c.fill(); c.stroke();
    for (const [x, y, r] of [[268, 150, 14], [305, 190, 20], [300, 138, 8]]) { disc(c, x, y, r); c.stroke(); }
    c.fillStyle = line;
    for (let i = 0; i < 70; i++) { disc(c, (i * 137.5) % WIDTH, (i * 91.3) % 700, i % 7 ? 1.2 : 2.4); c.fill(); }
    for (const stars of [[[40, 70], [90, 40], [140, 90], [120, 150], [60, 140], [40, 70]], [[60, 420], [130, 390], [190, 440], [260, 410], [320, 460]], [[220, 600], [270, 560], [330, 600], [280, 650]]]) {
      path(c, ...stars); c.stroke();
      for (const [x, y] of stars) { disc(c, x, y, 3.5); c.fill(); }
    }
  } },
  { tall: 480, draw(c, land) {
    c.save(); c.globalAlpha *= .45;
    for (let i = 0; i <= WIDTH; i += 24) { path(c, [i, 0], [i, 480]); c.stroke(); }
    for (let i = 0; i < 480; i += 24) { path(c, [0, i], [WIDTH, i]); c.stroke(); }
    c.restore();
    c.fillStyle = land;
    for (const [x, y, w, h] of [[24, 24, 192, 120], [240, 24, 96, 120], [24, 288, 96, 96], [144, 288, 192, 96]]) {
      box(c, x, y, w, h, 2); c.fill(); c.stroke();
      path(c, [x, y], [x + w, y + h]); c.stroke(); path(c, [x + w, y], [x, y + h]); c.stroke();
    }
    for (const [x, y, w] of [[24, 168, 312], [24, 192, 264], [24, 216, 288], [24, 408, 96], [144, 408, 168]]) { box(c, x, y - 5, w, 10, 5); c.fill(); c.stroke(); }
  } },
];

export function drawPlace(c, stage, height, travelled) {
  const place = PLACES[stage % SCENES];
  const [ground, land, line] = TINTS[(stage + Math.floor(stage / SCENES)) % TINTS.length];
  c.fillStyle = ground;
  c.fillRect(-20, -20, WIDTH + 40, height + 40);
  c.strokeStyle = line;
  c.lineWidth = 1.2;
  for (let y = travelled % place.tall - place.tall; y < height; y += place.tall) {
    c.save(); c.translate(0, y); place.draw(c, land, line); c.restore();
  }
}

/* ---------- Enemies: one small, one mid and one big for each place ---------- */

const pill = (words, corners) => (c, e, fill) => {
  c.fillStyle = fill ?? LOOKS[e.look];
  box(c, -31, -12.5, 62, 25, corners?.[e.look] ?? 12.5); c.fill();
  c.fillStyle = C.ink; text(c, words[e.look], 0, 1, 12);
};

const SMALL = [
  pill(['Buy Now', 'Click Me', 'Submit!'], [0, 13, 3]),
  // Form fields with something wrong
  (c, e, fill) => {
    c.fillStyle = fill ?? C.white; box(c, -31, -12.5, 62, 25, 3); c.fill();
    c.strokeStyle = C.coral; c.lineWidth = 3; box(c, -29.5, -11, 59, 22, 2); c.stroke();
    c.fillStyle = C.ink; text(c, ['Email *', 'Fax *', 'Name *'][e.look], 0, 1, 12, 500);
  },
  pill(['99+ new', 'Ding!', 'Psst…']),
  (c, e, fill) => {
    c.fillStyle = fill ?? LOOKS[e.look];
    path(c, [-31, 0], [-22, -12.5], [22, -12.5], [31, 0], [22, 12.5], [-22, 12.5]); c.fill();
    c.fillStyle = C.ink; text(c, ['404', '500', 'NaN'][e.look], 0, 1, 14, 800);
  },
  // Bugs
  (c, e, fill) => {
    const kick = Math.sin(e.age * 18) * 3;
    c.strokeStyle = fill ?? LOOKS[e.look]; c.lineWidth = 2.5;
    for (const x of [-10, 0, 10]) { path(c, [x - kick, -13], [x, -7], [x, 7], [x + kick, 13]); c.stroke(); }
    c.fillStyle = fill ?? LOOKS[e.look];
    c.beginPath(); c.ellipse(-3, 0, 19, 10, 0, 0, 7); c.fill(); disc(c, 19, 0, 7); c.fill();
    c.strokeStyle = C.ink; c.lineWidth = 1.5; path(c, [-21, 0], [13, 0]); c.stroke();
    c.fillStyle = C.ink; for (const y of [-3, 3]) { disc(c, 21, y, 1.7); c.fill(); }
  },
  // Off-brand type
  (c, e, fill) => {
    c.fillStyle = fill ?? LOOKS[e.look]; box(c, -31, -12.5, 62, 25, 2); c.fill();
    c.fillStyle = C.ink; text(c, ['Papyrus', 'Comic', 'Impact'][e.look], 0, 1, 14, 400, ['Papyrus, fantasy', '"Comic Sans MS", cursive', 'Impact, sans-serif'][e.look]);
  },
];

const MID = [
  // Stuck toggle
  (c, e, fill) => {
    const on = Math.sin(e.age * 5) > 0;
    c.fillStyle = fill ?? (on ? C.coral : C.gray); box(c, -22, -13, 44, 26, 13); c.fill();
    c.fillStyle = C.ink; disc(c, on ? 9 : -9, 0, 9.5); c.fill();
  },
  // Pre-ticked checkbox
  (c, e, fill) => {
    c.fillStyle = fill ?? C.yellow; box(c, -16, -16, 32, 32, 4); c.fill();
    c.strokeStyle = C.ink; c.lineWidth = 4.5; path(c, [-9, 0], [-3, 7], [9, -7]); c.stroke();
  },
  // Notification bell
  (c, e, fill) => {
    c.save(); c.rotate(Math.sin(e.age * 12) * .25);
    c.fillStyle = fill ?? C.yellow; c.beginPath(); c.arc(0, -3, 12, Math.PI, 0); c.lineTo(16, 10); c.lineTo(-16, 10); c.fill(); disc(c, 0, 12, 4); c.fill();
    c.restore();
    c.fillStyle = C.coral; disc(c, 12, -10, 8); c.fill(); c.fillStyle = C.ink; text(c, '9', 12, -9.5, 11, 800);
  },
  // Endless spinner
  (c, e, fill) => {
    c.lineWidth = 6; c.strokeStyle = C.gray; disc(c, 0, 0, 14); c.stroke();
    c.strokeStyle = fill ?? C.sky; c.beginPath(); c.arc(0, 0, 14, e.age * 7, e.age * 7 + 2); c.stroke();
  },
  // Rogue cursor
  (c, e, fill) => {
    c.save(); c.rotate(Math.sin(e.age * 4) * .3 + Math.PI);
    c.fillStyle = fill ?? C.white; c.strokeStyle = C.ink; c.lineWidth = 2; c.lineJoin = 'round';
    path(c, [-10, -17], [-10, 11], [-3, 5], [2, 17], [8, 14], [3, 3], [12, 2], [-10, -17]); c.fill(); c.stroke(); c.restore();
  },
  // Broken image
  (c, e, fill) => {
    c.fillStyle = fill ?? C.white; box(c, -20, -16, 40, 32, 2); c.fill();
    c.fillStyle = C.green; path(c, [-16, 12], [-6, -2], [2, 12]); c.fill();
    c.fillStyle = C.yellow; disc(c, -8, -8, 3.5); c.fill();
    c.strokeStyle = C.coral; c.lineWidth = 3; path(c, [4, -16], [-1, -6], [7, 2], [2, 16]); c.stroke();
  },
];

const PANELS = [
  ['WAIT!', 'Join our newsletter', C.coral],
  ['I’m a robot', 'Select all the drift', C.sky],
  ['Cookies?', 'Accept all 1,482', C.yellow],
  ['Oops', 'Please try again later', C.coral],
  ['Update Now', 'Restarting in 3…', C.sky],
  ['1 of 48', 'Auto-playing carousel', C.yellow],
];

function drawPanel(c, e, fill) {
  const [title, line, bar] = PANELS[e.scene];
  c.fillStyle = fill ?? C.white; box(c, -59, -38, 118, 76, 4); c.fill();
  c.fillStyle = bar; box(c, -59, -38, 118, 17, [4, 4, 0, 0]); c.fill();
  c.strokeStyle = C.ink; c.lineWidth = 2; path(c, [46, -33], [53, -26]); c.stroke(); path(c, [53, -33], [46, -26]); c.stroke();
  c.fillStyle = C.ink; text(c, title, 0, -4, 16, 800); text(c, line, 0, 14, 10, 500);
  c.fillStyle = '#D9DDE5'; box(c, -45, 26, 90, 5, 2); c.fill();
  c.fillStyle = C.violet; box(c, -45, 26, 90 * Math.max(e.hp / e.full, 0), 5, 2); c.fill();
}

// The Legacy Modal. Pieces of it fall away as it takes damage.
function drawBoss(c, e, fill) {
  const left = e.hp / e.full, shaky = left < .33 ? Math.sin(e.age * 40) * 1.5 : 0;
  c.translate(shaky, 0);
  const tall = left > .33 ? 132 : 104;
  c.fillStyle = 'rgba(0,0,0,.35)'; box(c, -112, -58, 236, tall, 3); c.fill();
  c.fillStyle = fill ?? '#D6D3CB'; box(c, -118, -66, 236, tall, 3); c.fill();
  c.fillStyle = '#1B3FA8'; c.fillRect(-114, -62, 228, 24);
  c.fillStyle = C.white; c.textAlign = 'left'; text(c, 'legacy-modal-v1-FINAL', -108, -49.5, 11, 700); c.textAlign = 'center';
  c.fillStyle = C.ink; text(c, left > .33 ? 'Are you sure?' : 'Are you SURE?!', 0, -10, 19, 800);
  text(c, 'This cannot be undone.', 0, 11, 11.5, 500);
  const button = (x, words) => { c.fillStyle = '#EFEDE8'; box(c, x - 40, 26, 80, 24, 2); c.fill(); c.strokeStyle = '#77736A'; c.lineWidth = 1.5; c.stroke(); c.fillStyle = C.ink; text(c, words, x, 38.5, 12); };
  if (left > .66) button(-50, 'OK');
  if (left > .33) button(50, 'Cancel');
  c.strokeStyle = '#77736A'; c.lineWidth = 2;
  if (left < .66) { path(c, [-118, 20], [-90, 10], [-96, 34], [-60, 52]); c.stroke(); }
  if (left < .33) { path(c, [118, -20], [84, -8], [92, 16], [58, 38]); c.stroke(); }
  // The close button: its weak spot, always on the move.
  const pulse = 14 + Math.sin(e.age * 8) * 1.5;
  c.fillStyle = C.coral; box(c, e.weak - pulse, -50 - pulse, pulse * 2, pulse * 2, 4); c.fill();
  c.strokeStyle = C.white; c.lineWidth = 2; c.stroke();
  c.strokeStyle = C.ink; c.lineWidth = 4; path(c, [e.weak - 6, -56], [e.weak + 6, -44]); c.stroke(); path(c, [e.weak + 6, -56], [e.weak - 6, -44]); c.stroke();
}

export function drawEnemy(c, e) {
  if (e.age < 0) return;
  c.save();
  c.translate(e.x, e.y);
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  const fill = e.flash ? (e.role === 'big' || e.role === 'boss' ? '#FFD9D0' : C.white) : undefined;
  ({ small: SMALL[e.scene], mid: MID[e.scene], big: drawPanel, boss: drawBoss })[e.role](c, e, fill);
  c.restore();
}

/* ---------- Pickups: a color and a picture each ---------- */

export const PICKUPS = {
  wide: { name: 'Wider Shot', color: C.cyan, draw(c) { for (const x of [-5, 0, 5]) { box(c, x - 1.2, -6, 2.4, 12, 1); c.fill(); } } },
  laser: { name: 'Laser', color: C.yellow, draw(c) { box(c, -2.5, -8, 5, 16, 1); c.fill(); } },
  missiles: { name: 'Seeking Missiles', color: '#B79AE8', draw(c) { path(c, [0, -8], [4, -2], [4, 4], [7, 8], [-7, 8], [-4, 4], [-4, -2]); c.fill(); } },
  wings: { name: 'Wingmen', color: C.green, draw(c) { for (const x of [-5.5, 5.5]) { path(c, [x, -6], [x + 4.5, 6], [x - 4.5, 6]); c.fill(); } } },
  bomb: { name: '+1 Cache Bomb', color: C.white, draw(c) { disc(c, 0, 1.5, 6); c.fill(); box(c, -1.5, -8, 3, 5, 1); c.fill(); } },
};

export function drawPickup(c, { kind, x, y, age }) {
  const { color, draw } = PICKUPS[kind];
  c.save(); c.translate(x, y); c.rotate(Math.sin(age * 3) * .15);
  c.globalAlpha = .28; c.fillStyle = color; box(c, -18, -18, 36, 36, 10); c.fill(); c.globalAlpha = 1;
  box(c, -13, -13, 26, 26, 7); c.fill();
  c.fillStyle = C.ink; draw(c);
  c.restore();
}
