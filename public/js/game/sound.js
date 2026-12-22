// Small synthesized sounds, so there is nothing to download. Off until asked for.
let audio = null, on = false;

function note(from, to, length, type = 'square', volume = .05, wait = 0) {
  const start = audio.currentTime + wait, wave = audio.createOscillator(), level = audio.createGain();
  wave.type = type;
  wave.frequency.setValueAtTime(from, start);
  wave.frequency.exponentialRampToValueAtTime(to, start + length);
  level.gain.setValueAtTime(volume, start);
  level.gain.exponentialRampToValueAtTime(.0001, start + length);
  wave.connect(level).connect(audio.destination);
  wave.start(start);
  wave.stop(start + length);
}
const tune = (notes, step = .09) => notes.forEach((n, i) => note(n, n, step * 1.6, 'triangle', .09, i * step));

const SOUNDS = {
  pop: () => note(520, 160, .09),
  blast: () => note(240, 70, .12, 'sawtooth', .04),
  sweep: () => tune([660, 880], .07),
  token: () => tune([523, 659, 784], .06),
  life: () => tune([523, 659, 784, 1047], .08),
  stage: () => tune([392, 523, 659], .1),
  hurt: () => note(300, 50, .45, 'sawtooth', .09),
  bomb: () => { note(160, 28, .8, 'sawtooth', .12); note(900, 90, .5, 'square', .04); },
  boss: () => { for (const i of [0, 1, 2]) note(196, 98, .3, 'sawtooth', .08, i * .34); },
  bossdown: () => { note(200, 25, 1.4, 'sawtooth', .12); tune([523, 659, 784, 1047, 1319], .14); },
};

let lastPop = 0;
export function sound(type) {
  if (!on || !SOUNDS[type]) return;
  if (type === 'pop' || type === 'blast') { if (audio.currentTime - lastPop < .04) return; lastPop = audio.currentTime; }
  SOUNDS[type]();
}
export const soundOn = () => on;
/** Has to run inside a tap or key press, or browsers keep it silent. */
export function toggleSound() {
  on = !on;
  if (on) { audio ??= new (window.AudioContext ?? window.webkitAudioContext)(); audio.resume(); SOUNDS.token(); }
  return on;
}
