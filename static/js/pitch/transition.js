// Runs a DOM change as a view transition when the browser has them and the
// reader hasn't asked for less motion. Otherwise the change just happens.

/**
 * @param {() => void} update
 * @returns {Promise<void>} settles once the change is on screen and at rest
 */
export function withTransition(update) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || still) {
    update();
    return Promise.resolve();
  }
  return document.startViewTransition(update).finished.catch(() => {});
}
