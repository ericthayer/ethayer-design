// Case studies: left/right arrow keys and a sideways swipe follow the pager's
// own Previous and Next links, so the order always matches it.
// Deliberately undocumented on the page: the pager at the end is the way
// through, and this is there for whoever tries it.

const EDGE = 32; // px; swipes from the screen edge belong to the browser's back gesture
const DISTANCE = 70; // px across before a swipe counts
const SLOPE = 2; // at least this much more across than down
const TIME = 700; // ms; slower is a drag or a hesitation

// Things that use arrow keys or sideways drags themselves.
const OWN_INPUT = 'input, textarea, select, video, audio, dialog, [contenteditable], [role="tablist"], [role="slider"]';

const busy = () => Boolean(document.querySelector('dialog[open]'))
  || document.documentElement.classList.contains('fslightbox-open');

/** True when the target, or something around it, wants this input. */
function claimed(target) {
  if (!(target instanceof Element)) return false;
  if (target.closest(OWN_INPUT)) return true;
  for (let node = target; node && node !== document.body; node = node.parentElement) {
    if (node.scrollWidth > node.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(node).overflowX)) return true;
  }
  return false;
}

function go(rel) {
  const link = document.querySelector(`.case-study__pager-link[rel="${rel}"]`);
  if (link) location.assign(link.href);
}

document.addEventListener('keydown', (event) => {
  const rel = { ArrowLeft: 'prev', ArrowRight: 'next' }[event.key];
  if (!rel || event.defaultPrevented || event.repeat) return;
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (busy() || claimed(event.target)) return;
  go(rel);
});

let start = null;

document.addEventListener('touchstart', (event) => {
  start = null;
  if (event.touches.length !== 1 || busy() || claimed(event.target)) return;
  if ((window.visualViewport?.scale ?? 1) > 1.01) return; // zoomed in: sideways means pan
  const { clientX: x, clientY: y } = event.touches[0];
  if (x < EDGE || x > innerWidth - EDGE) return;
  start = { x, y, time: event.timeStamp };
}, { passive: true });

document.addEventListener('touchcancel', () => { start = null; }, { passive: true });

document.addEventListener('touchend', (event) => {
  if (!start) return;
  const { clientX, clientY } = event.changedTouches[0];
  const across = clientX - start.x;
  const down = clientY - start.y;
  const quick = event.timeStamp - start.time < TIME;
  start = null;
  if (!quick || Math.abs(across) < DISTANCE || Math.abs(across) < Math.abs(down) * SLOPE) return;
  if (!getSelection().isCollapsed) return; // adjusting a text selection
  go(across < 0 ? 'next' : 'prev');
}, { passive: true });
