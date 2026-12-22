// Drift Patrol's screen: a full-size native <dialog> over the current page.
// Loaded by launch.js only when someone opens the game. The rules live in rules.js.
import {
  APPROVED, DURATION, UNTIMED_COUNT, crossingAt, gapAt, createDealer, newScore, judge, describe,
} from './rules.js';

const STYLES = '/css/drift-patrol.css';
const LANES = 3;
const LONGEST_FRAME = 100; // ms; a stalled tab must not teleport every component into production
const SETTLE = 600; // ms the end screen ignores taps meant for the last component
const LOOK = 350; // ms a new No Timer button is on screen before an answer counts, so a double click can't judge two
const BEST = { timed: 'drift-patrol-best', untimed: 'drift-patrol-best-no-timer' };
const NAMES = { color: 'color', corners: 'corners', padding: 'padding', weight: 'type weight' };

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

const part = (props, tag = 'span') => {
  const node = document.createElement(tag);
  node.className = 'drift-part';
  Object.assign(node.dataset, props);
  node.textContent = 'Book Now';
  return node;
};
const example = props => part({ ...APPROVED, ...props }).outerHTML;

const MARKUP = `
<header class="drift__head">
  <h1 class="drift__title" id="drift-title">Drift Patrol</h1>
  <p class="drift__stat" data-in="timed"><span>Time</span> <b data-time></b></p>
  <p class="drift__stat" data-in="untimed"><span>Button</span> <b data-count></b></p>
  <p class="drift__stat" data-in="timed untimed"><span>Score</span> <b data-points></b></p>
  <button type="button" class="drift__tool" data-in="timed" data-pause>Pause</button>
  <button type="button" class="drift__tool" data-close>Close</button>
</header>

<section class="drift__card" data-in="start" aria-labelledby="drift-start">
  <h2 class="drift__heading" id="drift-start" tabindex="-1">Catch the drift before it ships</h2>
  <p>An agent is shipping buttons. Most match the design system. Tap the ones that don’t before they reach production.</p>
  <div class="drift__lesson">
    <p class="drift__approved"><span>Approved</span> ${example({})}</p>
    <ul aria-label="What can drift">
      <li><span aria-hidden="true">${example({ color: 'amber' })}</span> Color</li>
      <li><span aria-hidden="true">${example({ corners: 'square' })}</span> Corners</li>
      <li><span aria-hidden="true">${example({ padding: 'tight' })}</span> Padding</li>
      <li><span aria-hidden="true">${example({ weight: 'light' })}</span> Type weight</li>
    </ul>
  </div>
  <p class="drift__keys">On a keyboard: left and right arrows choose a button, Space flags it.</p>
  <div class="button-group drift__actions">
    <button type="button" class="btn btn--lg" data-start="timed" aria-describedby="drift-timed-note">Start 60-Second Round</button>
    <button type="button" class="btn btn--lg" data-start="untimed">Play Without a Timer</button>
  </div>
  <p class="sr-only" id="drift-timed-note">Fast and visual. Play Without a Timer works with a screen reader.</p>
</section>

<div class="drift__spec" data-in="timed untimed">
  <p class="drift__approved"><span>Approved</span> ${example({})} <span class="sr-only">${describe(APPROVED)}</span></p>
</div>

<div class="drift__floor" data-in="timed">
  <p class="drift__ends" aria-hidden="true"><span>← Production</span> <span>Agent</span></p>
  <div class="drift__stage" tabindex="0" role="group" aria-label="Moving buttons. Left and right arrows choose one, Space flags it."></div>
  <div class="drift__paused" hidden>
    <p>Paused</p>
    <button type="button" class="btn btn--lg" data-resume>Resume</button>
  </div>
</div>

<div class="drift__floor drift__floor--single" data-in="untimed">
  <div class="drift__bench" aria-hidden="true"></div>
  <p class="drift__verdict" aria-hidden="true"></p>
  <p class="sr-only" role="status" id="drift-status"></p>
  <div class="button-group drift__actions">
    <button type="button" class="btn btn--lg" data-call="flag" aria-describedby="drift-status">Flag It</button>
    <button type="button" class="btn btn--lg btn--secondary" data-call="ship" aria-describedby="drift-status">Ship It</button>
  </div>
</div>

<section class="drift__card" data-in="end" aria-labelledby="drift-end">
  <h2 class="drift__heading" id="drift-end" tabindex="-1"></h2>
  <p data-last></p>
  <p class="drift__final"><b data-final></b> <span data-best></span></p>
  <dl class="drift__tally">
    <div><dt>Caught</dt><dd data-caught></dd></div>
    <div><dt>Shipped</dt><dd data-shipped></dd></div>
    <div><dt>False alarms</dt><dd data-alarms></dd></div>
  </dl>
  <p>I do this for real: I write the rules that keep coding agents on the design system.</p>
  <div class="button-group drift__actions">
    <button type="button" class="btn btn--lg" data-again>Play Again</button>
    <a class="btn btn--lg btn--secondary" href="/work/agentic-orchestrator/">See Agentic Orchestrator</a>
  </div>
</section>`;

// Kept here too, for browsers that block storage.
const best = { timed: 0, untimed: 0 };
function storedBest(mode) {
  try { best[mode] = Math.max(best[mode], Number(localStorage.getItem(BEST[mode])) || 0); } catch { /* blocked */ }
  return best[mode];
}
function storeBest(mode, points) {
  best[mode] = points;
  try { localStorage.setItem(BEST[mode], String(points)); } catch { /* blocked */ }
}

function verdict(result, drift) {
  if (result === 'caught') return `Caught it. The ${NAMES[drift]} drifted.`;
  if (result === 'shipped') return `That shipped. The ${NAMES[drift]} drifted.`;
  if (result === 'false-alarm') return 'False alarm. That one was approved.';
  return 'Good call. That one was approved.';
}

function headline({ caught, shipped, falseAlarms }) {
  if (!shipped && !falseAlarms && caught) return 'Nothing got past you';
  if (falseAlarms > caught) return 'Too many false alarms';
  if (!shipped && caught) return 'Production is clean';
  if (caught > shipped) return 'Most of it held';
  return 'Production has drifted';
}

class DriftPatrol {
  #dialog = document.createElement('dialog');
  #mode = 'timed';
  #score = newScore();
  #dealer = null;
  #endedAt = 0;
  // Timed round
  #live = new Set();
  #selected = null;
  #clock = 0;
  #last = 0;
  #nextAt = 0;
  #lane = 0;
  #frame = 0;
  #running = false;
  // No Timer round
  #index = 0;
  #current = null;
  #dealtAt = 0;

  constructor() {
    const dialog = this.#dialog;
    dialog.className = 'drift';
    dialog.setAttribute('aria-labelledby', 'drift-title');
    dialog.innerHTML = MARKUP;
    document.body.append(dialog);

    dialog.addEventListener('close', () => this.#stop());
    dialog.addEventListener('click', event => this.#onClick(event));
    // Holding Enter on a button repeats its click.
    dialog.addEventListener('keydown', event => {
      if (event.repeat && event.key === 'Enter') event.preventDefault();
    });
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.#pause(); });

    const stage = this.#$('.drift__stage');
    stage.addEventListener('pointerdown', event => {
      const item = event.button === 0 && this.#itemFrom(event.target);
      if (item) this.#call(item, true);
    });
    // Keep focus on the stage, so the arrow keys still work after a tap.
    stage.addEventListener('mousedown', event => { event.preventDefault(); stage.focus({ preventScroll: true }); });
    stage.addEventListener('keydown', event => this.#onKey(event));
  }

  open() {
    if (this.#dialog.open) return;
    this.#show('start');
    this.#dialog.showModal();
    this.#$(`[data-start="${reducedMotion.matches ? 'untimed' : 'timed'}"]`).focus();
  }

  #$(selector) { return this.#dialog.querySelector(selector); }

  #text(name, value) { this.#$(`[data-${name}]`).textContent = value; }

  #show(view) {
    this.#dialog.dataset.view = view;
    for (const node of this.#dialog.querySelectorAll('[data-in]')) node.hidden = !node.dataset.in.split(' ').includes(view);
    if (view === 'start') {
      const calm = reducedMotion.matches;
      this.#$('[data-start="timed"]').classList.toggle('btn--secondary', calm);
      this.#$('[data-start="untimed"]').classList.toggle('btn--secondary', !calm);
    }
    this.#dialog.scrollTop = 0;
  }

  #onClick(event) {
    const button = event.target.closest('button, a');
    if (!button) return;
    if (this.#dialog.dataset.view === 'end' && performance.now() - this.#endedAt < SETTLE) return event.preventDefault();
    const item = this.#itemFrom(button);
    // A click no pointer made: assistive technology. Pointers were scored on pointerdown.
    if (item) return event.detail === 0 && this.#call(item, true);
    const { start, call, close, pause, resume, again } = button.dataset;
    if (close !== undefined) this.#dialog.close();
    else if (start) this.#begin(start);
    else if (again !== undefined) this.#begin(this.#mode);
    else if (pause !== undefined) this.#pause();
    else if (resume !== undefined) this.#resume();
    else if (call) this.#answer(call === 'flag');
  }

  #begin(mode) {
    this.#stop();
    this.#mode = mode;
    this.#score = newScore();
    this.#text('last', '');
    this.#dealer = createDealer();
    this.#text('points', 0);
    this.#show(mode);
    if (mode === 'timed') {
      Object.assign(this.#$('.drift__paused'), { hidden: true });
      this.#clock = 0;
      this.#nextAt = 0;
      this.#$('.drift__stage').focus({ preventScroll: true });
      this.#run();
    } else {
      this.#index = 0;
      this.#$('.drift__verdict').textContent = '';
      this.#deal('');
      this.#$('[data-call="flag"]').focus();
    }
  }

  #end() {
    this.#stop();
    const { points, caught, shipped, falseAlarms } = this.#score;
    const previous = storedBest(this.#mode);
    if (points > previous) storeBest(this.#mode, points);
    this.#text('final', `${points} points`);
    this.#text('best', points > previous ? 'Your best yet' : `Your best is ${previous}`);
    this.#text('caught', caught);
    this.#text('shipped', shipped);
    this.#text('alarms', falseAlarms);
    this.#$('#drift-end').textContent = headline(this.#score);
    this.#endedAt = performance.now();
    this.#show('end');
    // Not a button: someone still pressing Space would start another round.
    this.#$('#drift-end').focus();
  }

  /** Ends the loop and clears the stage. Safe to call at any time. */
  #stop() {
    this.#running = false;
    cancelAnimationFrame(this.#frame);
    this.#live.clear();
    this.#selected = null;
    this.#$('.drift__stage').replaceChildren();
  }

  /* ---------- Timed round ---------- */

  #run() {
    this.#running = true;
    this.#last = performance.now();
    this.#frame = requestAnimationFrame(this.#tick);
  }

  #pause() {
    if (!this.#running) return;
    this.#running = false;
    cancelAnimationFrame(this.#frame);
    this.#$('.drift__paused').hidden = false;
    this.#$('[data-pause]').hidden = true;
    this.#$('[data-resume]').focus();
  }

  #resume() {
    this.#$('.drift__paused').hidden = true;
    this.#$('[data-pause]').hidden = false;
    this.#$('.drift__stage').focus({ preventScroll: true });
    this.#run();
  }

  #tick = now => {
    if (!this.#running) return;
    this.#clock += Math.min(now - this.#last, LONGEST_FRAME);
    this.#last = now;
    if (this.#clock >= DURATION) return this.#end();
    this.#text('time', Math.ceil((DURATION - this.#clock) / 1000));

    const width = this.#$('.drift__stage').clientWidth;
    if (this.#clock >= this.#nextAt) {
      this.#release();
      this.#nextAt = this.#clock + gapAt(this.#clock);
    }
    for (const item of this.#live) {
      const progress = (this.#clock - item.born) / item.crossing;
      if (progress >= 1) this.#call(item, false);
      else item.node.style.translate = `${item.x = width - progress * (width + item.width)}px`;
    }
    this.#frame = requestAnimationFrame(this.#tick);
  };

  #release() {
    const component = this.#dealer.next(this.#clock);
    const node = part(component.props, 'button');
    node.type = 'button';
    node.tabIndex = -1; // the stage holds focus; arrows move the choice
    node.setAttribute('aria-label', describe(component.props));
    this.#lane = (this.#lane + 1 + Math.floor(Math.random() * (LANES - 1))) % LANES; // never the same lane twice running
    node.style.setProperty('--lane', this.#lane);
    this.#$('.drift__stage').append(node);
    const item = { ...component, node, lane: this.#lane, born: this.#clock, crossing: crossingAt(this.#clock), width: node.offsetWidth, x: Infinity };
    this.#live.add(item);
  }

  #itemFrom(target) {
    const node = target.closest?.('.drift__stage .drift-part');
    return node && [...this.#live].find(item => item.node === node);
  }

  /** Scores a moving component once: it leaves the live list first. */
  #call(item, flagged) {
    if (!this.#running || !this.#live.delete(item)) return;
    const { score, result, points } = judge(this.#score, item, flagged);
    this.#score = score;
    this.#text('points', score.points);
    if (this.#selected === item) this.#select(null);
    if (result === 'correct') return item.node.remove();
    this.#note(item, result, { caught: `+${points}`, 'false-alarm': 'Approved', shipped: 'Shipped' }[result]);
  }

  #note(item, result, text) {
    const note = document.createElement('span');
    note.className = 'drift__note';
    note.dataset.result = result;
    note.textContent = text;
    note.style.setProperty('--lane', item.lane);
    note.style.translate = `${Math.max(item.x === Infinity ? 0 : item.x, 8)}px`;
    item.node.replaceWith(note);
    setTimeout(() => note.remove(), 900);
  }

  #select(item) {
    this.#selected?.node.removeAttribute('data-chosen');
    this.#selected = item;
    item?.node.setAttribute('data-chosen', '');
  }

  #onKey(event) {
    const { key } = event;
    if (key === ' ' || key === 'Enter') {
      event.preventDefault();
      if (!event.repeat && this.#selected) this.#call(this.#selected, true);
      return;
    }
    if (key !== 'ArrowLeft' && key !== 'ArrowRight') return;
    event.preventDefault();
    // Only what can be seen, nearest production first.
    const width = this.#$('.drift__stage').clientWidth;
    const items = [...this.#live].filter(item => item.x < width - 24).sort((a, b) => a.x - b.x);
    if (!items.length) return;
    const at = items.indexOf(this.#selected);
    const next = at < 0 ? 0 : at + (key === 'ArrowRight' ? 1 : -1);
    this.#select(items[Math.min(Math.max(next, 0), items.length - 1)]);
  }

  /* ---------- No Timer round ---------- */

  #deal(said) {
    this.#dealtAt = performance.now();
    this.#current = this.#dealer.next((this.#index / UNTIMED_COUNT) * DURATION);
    this.#text('count', `${this.#index + 1} of ${UNTIMED_COUNT}`);
    this.#$('.drift__bench').replaceChildren(part(this.#current.props));
    this.#$('[role="status"]').textContent = `${said} Button ${this.#index + 1} of ${UNTIMED_COUNT}: ${describe(this.#current.props)}.`.trim();
  }

  #answer(flagged) {
    if (performance.now() - this.#dealtAt < LOOK) return;
    const { score, result } = judge(this.#score, this.#current, flagged);
    this.#score = score;
    this.#text('points', score.points);
    const said = verdict(result, this.#current.drift);
    const line = this.#$('.drift__verdict');
    line.textContent = said;
    line.dataset.result = result;
    if (++this.#index < UNTIMED_COUNT) return this.#deal(said);
    this.#text('last', `Last button: ${said[0].toLowerCase()}${said.slice(1)}`);
    this.#end();
  }
}

let game;

function loadStyles() {
  return new Promise((resolve, reject) => {
    const link = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: STYLES, onload: resolve });
    link.onerror = () => { link.remove(); reject(new Error('Drift Patrol styles did not load')); };
    document.head.append(link);
  });
}

/** Opens the game. `ready` runs once everything has loaded, just before it shows. */
export async function openDriftPatrol(ready) {
  if (!game) {
    await loadStyles();
    game ??= new DriftPatrol();
  }
  ready?.();
  game.open();
}
