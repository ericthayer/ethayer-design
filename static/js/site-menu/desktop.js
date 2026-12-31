import { createMenuArt } from './art.js';
import { morph } from './morph.js';

const WIDE = '(min-width: 48em)';

/** True for a plain click that will load another page in this tab.
 * @param {MouseEvent} event
 * @param {HTMLAnchorElement} link
 */
function leavesPage(event, link) {
  return link.origin === location.origin && !link.hash && !link.target && !link.hasAttribute('download')
    && event.button === 0 && !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey);
}

/** One dialog for every viewport, using the header's original button and links.
 * @param {HTMLElement} menu
 */
export function mountPanelMenu(menu, indexNumber = 0) {
  const links = [...menu.querySelectorAll('.nav-main__link')];
  const fallback = menu.querySelector('.menu-disclosure');
  const summary = fallback?.querySelector('summary');
  const trigger = document.createElement('button');
  if (!summary || !links.length || !window.HTMLDialogElement) return false;
  trigger.type = 'button';
  trigger.className = 'menu-toggle';
  trigger.innerHTML = summary.innerHTML;
  trigger.setAttribute('aria-expanded','false');
  const header = menu.closest('header');
  const dialog = document.createElement('dialog');
  dialog.id = 'folio-menu-' + indexNumber;
  dialog.className = 'folio-menu';
  dialog.setAttribute('aria-label', 'Site navigation');
  dialog.innerHTML = `
    <div class="folio-index">
      <div class="folio-bar">
        <a href="/" aria-label="Eric Thayer home" class="folio-brand">Eric Thayer</a>
        <button class="folio-close" autofocus><span class="folio-close-glyph" aria-hidden="true">×</span><span class="folio-close-icon" aria-hidden="true"></span><span class="folio-close-label">Close</span></button>
      </div>
      <nav class="folio-sections" aria-label="Main sections"><ul class="folio-list"></ul></nav>
      <div class="folio-footer"></div>
    </div>`;
  const index = dialog.querySelector('.folio-index');
  const list = index.querySelector('.folio-list');
  const footer = index.querySelector('.folio-footer');
  for (const source of document.querySelectorAll('.site-footer .contact-nav, .site-footer .copyrights')) {
    const copy = source.cloneNode(true);
    copy.querySelector('nav')?.setAttribute('aria-label', 'Social and email links');
    copy.querySelectorAll('.icon-tooltip').forEach(el => el.remove());
    footer.append(copy);
  }
  const logo = header.querySelector('.site-title svg')?.cloneNode(true);
  if (logo) {
    logo.querySelectorAll('title,desc').forEach(node => node.remove());
    logo.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
    logo.setAttribute('aria-hidden','true');
    index.querySelector('.folio-brand').replaceChildren(logo);
  }
  const art = createMenuArt();
  dialog.append(art.element);
  function report(open) {
    trigger.setAttribute('aria-expanded', String(open));
    menu.dispatchEvent(new CustomEvent('site-menu:toggle', {detail:{open}, bubbles:true}));
  }
  // Use the same destinations and current-section semantics as the native menu.
  for (const link of links) {
    const direct = link.cloneNode(false);
    direct.className = 'folio-link';
    direct.textContent = link.textContent.trim();
    const item = document.createElement('li');
    item.append(direct);
    list.append(item);
  }
  const root = document.documentElement;
  const wide = window.matchMedia(WIDE);
  /** Keeps the logo exactly where the header shows it. */
  function alignBrand() {
    const box = header.querySelector('.site-title svg')?.getBoundingClientRect();
    if (!box) return;
    const top = Math.max(0, box.top);
    dialog.style.setProperty('--brand-width', `${box.width}px`);
    dialog.style.setProperty('--brand-block-width', `${box.left * 2 + box.width}px`);
    dialog.style.setProperty('--brand-block-height', `${top * 2 + box.height}px`);
  }
  /** Puts Close exactly where the Menu button is, icon on icon. */
  function alignClose() {
    const button = trigger.getBoundingClientRect();
    const icon = trigger.querySelector('.menu-toggle__icon').getBoundingClientRect();
    const place = {
      top:Math.max(0, button.top), right:window.innerWidth - button.right,
      width:button.width, height:button.height, inset:icon.left - button.left,
    };
    for (const [name, value] of Object.entries(place)) dialog.style.setProperty(`--close-${name}`, `${value}px`);
  }
  function fit() {
    alignClose();
    alignBrand();
    art.fit();
  }
  function hide() {
    if (!dialog.open) return;
    dialog.close();
    report(false);
    root.classList.remove('folio-open');
  }
  function show() {
    if (dialog.open) return;
    // Hiding the page's scrollbar must not shift the page behind the panel.
    root.style.setProperty('--folio-scrollbar', `${window.innerWidth - root.clientWidth}px`);
    dialog.showModal();
    dialog.scrollTop = 0;
    report(true);
    root.classList.add('folio-open');
    fit(); // last: the header's size follows the window, scrollbar included
  }
  /** Desktop plays one view transition; phones keep the panel's own slide. */
  const run = (change, ...classes) => (wide.matches ? morph(['folio-morph', ...classes], change) : change());
  const dismiss = () => { if (dialog.open) run(hide, 'folio-closing'); };
  trigger.onclick = () => run(show);
  dialog.oncancel = event => { event.preventDefault(); dismiss(); };
  dialog.onclick = event => {
    const link = event.target.closest('a');
    // On desktop the open menu fades straight into the next page.
    if (link && wide.matches && leavesPage(event, link)) return;
    if (link || event.target === dialog || event.target.closest('.folio-close, .menu-art')) dismiss();
  };
  window.addEventListener('pagehide', hide);
  window.addEventListener('resize', () => { if (dialog.open) fit(); });
  document.body.append(dialog);
  trigger.setAttribute('aria-controls', dialog.id);
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.classList.add('folio-trigger');
  const focused = fallback.contains(document.activeElement);
  fallback.replaceWith(trigger);
  if (focused) trigger.focus({preventScroll:true});
  if (fallback.open) trigger.click();
  return true;
}
