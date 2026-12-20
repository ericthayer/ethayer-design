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

/** Enhance the existing links only on desktop. The mobile custom element owns smaller sizes.
 * @param {HTMLElement} menu
 */
export function mountDesktopMenu(menu) {
  const links = [...menu.querySelectorAll('.nav-main__link')];
  const wide = matchMedia('(min-width: 48em)');
  if (!links.length || !window.HTMLDialogElement) return;
  const trigger = document.createElement('button');
  trigger.className = 'folio-trigger';
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.innerHTML = '<span class="menu-toggle__icon" aria-hidden="true"><span></span></span><span class="menu-toggle__label">Menu</span>';
  const dialog = document.createElement('dialog');
  dialog.className = 'folio-menu';
  dialog.setAttribute('aria-label', 'Site navigation');
  dialog.innerHTML = `
    <div class="folio-index">
      <button class="folio-close" autofocus>Close <span aria-hidden="true">×</span></button>
      <nav aria-label="Main sections"></nav>
      <div class="folio-social"><a href="/">Home</a><a href="${linkedin}">LinkedIn</a><a href="${github}">GitHub</a></div>
    </div>
    <nav class="folio-panel" id="folio-panel" hidden></nav>`;
  const index = dialog.querySelector('.folio-index');
  const nav = index.querySelector('nav');
  const panel = dialog.querySelector('.folio-panel');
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
      if (event.detail === 0) panel.firstElementChild.focus({preventScroll:true});
    };
    nav.append(button);
  }
  const dismiss = () => {
    if (!dialog.open) return;
    dialog.close();
    active?.setAttribute('aria-expanded', 'false');
    active = undefined;
    panel.hidden = true;
    panel.replaceChildren();
    document.documentElement.classList.remove('folio-open');
  };
  trigger.onclick = () => {
    if (!index.querySelector('.folio-tile')) index.append(tile(['Contact', '/contact/', art.coast]));
    const start = current || initial;
    if (start) select(start.button, start.items);
    dialog.showModal();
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
  wide.addEventListener('change', dismiss);
  window.addEventListener('pagehide', dismiss);
  document.body.append(dialog);
  menu.append(trigger);
  menu.classList.add('has-folio');
}
