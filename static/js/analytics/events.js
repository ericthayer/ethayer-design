// Names the few actions worth counting. No DOM changes, no network, no storage.

/** @typedef {{ name: 'resume-download' | 'project-visit' | 'email-click' | 'contact-send', data?: Record<string, string> }} SiteEvent */

const PROJECT = '.case-study, .project-card';

/**
 * The event a click on `link` stands for, or null when it isn't one we count.
 * Only the destination is recorded, never its query string.
 * @param {HTMLAnchorElement} link
 * @param {string} [origin]
 * @returns {SiteEvent | null}
 */
export function linkEvent(link, origin = location.origin) {
  if (link.protocol === 'mailto:') return { name: 'email-click' };
  if (link.hasAttribute('download')) return { name: 'resume-download' };
  if (link.origin !== origin && link.closest(PROJECT)) {
    return { name: 'project-visit', data: { to: link.host + link.pathname } };
  }
  return null;
}

/**
 * Reports events to `send` until `signal` aborts.
 * @param {(event: SiteEvent) => void} send
 * @param {{ root?: Document | HTMLElement, signal?: AbortSignal }} [options]
 */
export function watchEvents(send, { root = document, signal } = {}) {
  root.addEventListener('click', (event) => {
    const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
    const found = link && linkEvent(/** @type {HTMLAnchorElement} */ (link));
    if (found) send(found);
  }, { signal });
  // "submit" fires only once the browser has accepted the fields.
  root.addEventListener('submit', (event) => {
    if (event.target instanceof HTMLFormElement && event.target.name === 'contact') send({ name: 'contact-send' });
  }, { signal });
}
