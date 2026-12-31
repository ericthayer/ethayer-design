// Turns section headings into links to themselves. Clicking one copies its
// address and puts it in the address bar, without moving the page.
//
// The ids come from the templates, so a shared link works without this script.
// data-anchor on a heading links to another id, such as the section around it.

const HINT_ID = 'section-link-hint';

/**
 * @param {ParentNode} root
 * @param {string} [selector]
 * @returns {HTMLAnchorElement[]} The new links.
 */
export function addSectionLinks(root, selector = ':is(h2, h3)[id]') {
  const links = [];
  for (const heading of root.querySelectorAll(selector)) {
    // Card titles are links already; hidden headings have nothing to click.
    if (heading.matches('.sr-only') || heading.closest('a, dialog') || heading.querySelector('a, button')) continue;
    const link = document.createElement('a');
    link.className = 'section-link';
    link.href = `#${heading.dataset.anchor ?? heading.id}`;
    link.setAttribute('aria-describedby', HINT_ID);
    link.append(...heading.childNodes);
    heading.append(link);
    links.push(link);
  }
  if (links.length) listen(links);
  return links;
}

/** @param {HTMLAnchorElement[]} links */
function listen(links) {
  const hint = document.createElement('span');
  hint.id = HINT_ID;
  hint.hidden = true;
  hint.textContent = 'Copy link to this section';
  // The bubble people see is also what screen readers announce.
  const tip = document.createElement('span');
  tip.className = 'section-link-tip';
  tip.setAttribute('role', 'status');
  document.body.append(hint, tip);

  let timer = 0;
  let last = '';
  /** @param {HTMLAnchorElement} link @param {boolean} ok */
  const report = (link, ok) => {
    clearTimeout(timer);
    links.forEach(other => other.removeAttribute('data-copied'));
    link.toggleAttribute('data-copied', ok);
    let message = ok ? 'Link copied' : 'Link is in the address bar';
    if (message === last) message += '\u00A0'; // VoiceOver skips an identical message
    last = message;
    const box = link.getBoundingClientRect();
    tip.style.left = `${Math.max(8, box.left)}px`;
    tip.style.top = `${box.top > 52 ? box.top - 44 : box.bottom + 8}px`;
    tip.textContent = message;
    timer = window.setTimeout(() => {
      link.removeAttribute('data-copied');
      tip.textContent = '';
    }, 2000);
  };

  for (const link of links) {
    link.addEventListener('click', async event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      history.replaceState(history.state, '', link.hash);
      try {
        await navigator.clipboard.writeText(link.href);
        report(link, true);
      } catch {
        report(link, false);
      }
    });
  }
}

/**
 * Lines a shared link up again once the web fonts arrive: text above the
 * section can change height after the browser has already jumped to it.
 * Leaves the page alone if the visitor has started to move around.
 */
export async function settleOnSection() {
  let target = null;
  try {
    target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  } catch { /* not a valid address, so nothing to line up */ }
  if (!target?.closest('main')) return;

  let moved = false;
  const stop = new AbortController();
  for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown']) {
    addEventListener(type, () => { moved = true; }, { passive: true, signal: stop.signal });
  }
  // A reload or Back restores the visitor's own place on the page.
  const [visit] = performance.getEntriesByType('navigation');
  if (document.readyState !== 'complete') await new Promise(done => addEventListener('load', done, { once: true }));
  await document.fonts.ready;
  await new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)));
  stop.abort();
  if (!moved && visit?.type === 'navigate') target.scrollIntoView({ behavior: 'instant' });
}
