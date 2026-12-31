// Runs a DOM change inside a view transition, with classes on <html> while it
// plays so the stylesheet can name the parts and pick the animations.
// Without view transitions, or with reduced motion, the change just happens.

/** @returns {boolean} */
export function canMorph() {
  return 'startViewTransition' in document
    && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** @type {ViewTransition | null} */
let running = null;
/** @type {() => void} */
let cleanUp = () => {};

/**
 * @param {string[]} classNames Set on <html> until the transition ends.
 * @param {() => void} update The DOM change.
 * @returns {void}
 */
export function morph(classNames, update) {
  if (!canMorph()) {
    update();
    return;
  }
  const root = document.documentElement;
  running?.skipTransition();
  cleanUp();
  root.classList.add(...classNames);
  cleanUp = () => root.classList.remove(...classNames);
  const transition = document.startViewTransition(update);
  running = transition;
  // A skipped transition rejects `ready`; the change itself still ran.
  transition.ready.catch(() => {});
  transition.finished.catch(() => {}).then(() => {
    if (running !== transition) return;
    running = null;
    cleanUp();
  });
}
