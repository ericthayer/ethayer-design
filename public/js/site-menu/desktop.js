const github = 'https://github.com/ericthayer/';
const linkedin = 'https://www.linkedin.com/in/ethayerdesign/';
const art = {
  fields: 'advent/day-16.webp', coast: 'patterns/tides.svg',
  code: 'advent/day-04.webp', studio: 'clients/dmns-hero.webp',
  tools: 'projects/rundown.webp', archive: 'patterns/fields.svg',
  audit: 'advent/day-01.webp', config: 'projects/agents-config.webp'
};

const groups = {
  '/about/': [['CoBank', '/timeline/cobank/', art.fields], ['Health Scholars', '/timeline/health-scholars/', 'clients/hs-hero.webp'], ['About Eric', '/about/', art.coast]],
  '/work/': [['Univia', '/work/univia/', art.audit], ['CoBank Design System', '/work/cobank-ds/', art.fields], ['All case studies', '/work/', art.archive]],
  '/tools/': [['Agentic Orchestrator', '/work/agentic-orchestrator/', art.code], ['Rundown', '/work/rundown/', art.tools], ['All tools', '/tools/', art.config]],
  '/contact/': [['LinkedIn', linkedin, art.studio], ['GitHub', github, art.code], ['Get in touch', '/contact/', art.coast]]
};

function tile([label, href, image]) {
  const link = document.createElement('a');
  link.href = href;
  link.className = 'folio-tile';
  if (image.startsWith("patterns/")) link.classList.add("folio-art");
  link.style.setProperty('--image', 'url("/images/' + image + '")');
  link.textContent = label;
  return link;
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
        <button class="folio-close" autofocus><span aria-hidden="true">×</span> Close</button>
      </div>
      <nav class="folio-sections" aria-label="Main sections"></nav>
      <nav class="folio-mobile" aria-label="Main sections"></nav>
      <div class="folio-footer"></div>
    </div>
    <nav class="folio-panel" id="folio-panel-${indexNumber}" hidden></nav>`;
  const index = dialog.querySelector('.folio-index');
  const nav = index.querySelector('.folio-sections');
  const mobile = index.querySelector('.folio-mobile');
  const footer = index.querySelector('.folio-footer');
  for (const source of document.querySelectorAll('.site-footer .contact-nav, .site-footer .copyrights')) {
    const copy = source.cloneNode(true);
    copy.querySelector('nav')?.setAttribute('aria-label', 'Social and email links');
    copy.querySelectorAll('.icon-tooltip').forEach(el => el.remove());
    footer.append(copy);
  }
  const panel = dialog.querySelector('.folio-panel');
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
  let active;
  let initial, current;
  function select(button, items) {
    if (active === button) return;
    active?.setAttribute('aria-expanded', 'false');
    active = button;
    active.setAttribute('aria-expanded', 'true');
    panel.setAttribute('aria-label', button.textContent);
    panel.replaceChildren(...items.map(tile));
    panel.hidden = false;
  }
  for (const link of links) {
    const direct = document.createElement('a');
    direct.href = link.href;
    direct.textContent = link.textContent.trim();
    if (link.hasAttribute('aria-current')) direct.setAttribute('aria-current', 'page');
    mobile.append(direct);
    const items = groups[link.pathname];
    if (!items) {
      nav.append(link.cloneNode(true));
      continue;
    }
    const button = document.createElement('button');
    button.textContent = link.textContent.trim();
    if (link.hasAttribute("aria-current")) button.setAttribute("aria-current", "true");
    button.setAttribute('aria-controls', panel.id);
    button.setAttribute('aria-expanded', 'false');
    if (!initial || link.pathname === '/work/') initial = {button, items};
    if (link.hasAttribute('aria-current')) current = {button, items};
    button.onclick = event => {
      select(button, items);
      if (event.detail === 0) panel.firstElementChild.focus();
    };
    nav.append(button);
  }
  const dismiss = () => {
    if (!dialog.open) return;
    dialog.close();
    report(false);
    active?.setAttribute('aria-expanded', 'false');
    active = undefined;
    panel.hidden = true;
    panel.replaceChildren();
    document.documentElement.classList.remove('folio-open');
  };
  trigger.onclick = () => {
    const start = current || initial;
    if (start) select(start.button, start.items);
    dialog.showModal();
    dialog.scrollTop = 0;
    report(true);
    document.documentElement.classList.add('folio-open');
  };
  dialog.oncancel = event => { event.preventDefault(); dismiss(); };
  dialog.onclick = event => {
    if (event.target === dialog || event.target.closest('.folio-close,a')) dismiss();
  };
  panel.onkeydown = event => {
    if (event.key === 'ArrowRight' || event.key === 'Escape') {
      event.preventDefault();
      active?.focus();
      if (event.key === 'Escape') dismiss();
    }
  };
  // A rotation can hide the currently focused navigation group.
  window.matchMedia('(max-width:47.999em)').addEventListener('change', () => {
    if (dialog.open && !document.activeElement?.getClientRects().length) {
      index.querySelector('.folio-close').focus();
    }
  });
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
