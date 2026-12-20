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
  const theme = getComputedStyle(header);
  const dialog = document.createElement('dialog');
  dialog.id = 'folio-menu-' + indexNumber;
  for (const prop of ['--hero-1', '--hero-2']) {
    const value = theme.getPropertyValue(prop);
    if (value) dialog.style.setProperty(prop, value);
  }
  dialog.className = 'folio-menu';
  dialog.setAttribute('aria-label', 'Site navigation');
  dialog.innerHTML = `
    <div class="folio-index">
      <div class="folio-bar">
        <a href="/" aria-label="Eric Thayer home" class="folio-brand">Eric Thayer</a>
        <button class="folio-close" autofocus><span aria-hidden="true">×</span><span class="folio-close-label">Close</span></button>
      </div>
      <nav class="folio-sections" aria-label="Main sections"></nav>
      <div class="folio-footer"></div>
    </div>`;
  const index = dialog.querySelector('.folio-index');
  const nav = index.querySelector('.folio-sections');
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
  function report(open) {
    trigger.setAttribute('aria-expanded', String(open));
    menu.dispatchEvent(new CustomEvent('site-menu:toggle', {detail:{open}, bubbles:true}));
  }
  // Use the same destinations and current-section semantics as the native menu.
  for (const link of links) {
    const direct = link.cloneNode(false);
    direct.className = 'folio-tile';
    direct.textContent = link.textContent.trim();
    direct.insertAdjacentHTML('beforeend', `
      <span class="folio-arrow" aria-hidden="true">
        <svg viewBox="0 0 32 16" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M1 8h29m-6-6 6 6-6 6"/>
        </svg>
      </span>`);
    nav.append(direct);
  }
  const dismiss = () => {
    if (!dialog.open) return;
    dialog.close();
    report(false);
    document.documentElement.classList.remove('folio-open');
  };
  trigger.onclick = () => {
    dialog.showModal();
    dialog.scrollTop = 0;
    report(true);
    document.documentElement.classList.add('folio-open');
  };
  dialog.oncancel = event => { event.preventDefault(); dismiss(); };
  dialog.onclick = event => {
    if (event.target === dialog || event.target.closest('.folio-close,a')) dismiss();
  };
  window.addEventListener('pagehide', dismiss);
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
