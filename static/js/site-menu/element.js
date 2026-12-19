// <site-menu>: progressive full-screen menu for the main navigation.
// Light DOM, framework-free. Wraps the server-rendered <nav>; without JS the links stay inline.
//
//   <site-menu breakpoint="48em">
//     <nav aria-label="Main">
//       <button type="button" class="menu-toggle" aria-expanded="false" aria-controls="list-id" hidden>…</button>
//       <ul id="list-id">…</ul>
//     </nav>
//   </site-menu>
//
// Below `breakpoint` (default 48em) the list collapses behind the toggle and opens as a
// full-screen panel. While open, everything outside the menu is `inert`, the page does not
// scroll, Esc closes it and focus returns to the toggle. Above the breakpoint it closes itself.
// Emits `site-menu:toggle` with `detail: { open }`.
/** @typedef {import('./types').SiteMenuToggleDetail} SiteMenuToggleDetail */

const OPEN_CLASS = 'site-menu-open';

export class SiteMenu extends HTMLElement {
  /** @type {HTMLButtonElement | null} */ #toggle = null;
  /** @type {HTMLElement | null} */ #list = null;
  /** @type {HTMLElement | null} */ #label = null;
  /** @type {MediaQueryList | null} */ #mq = null;
  /** @type {HTMLElement[]} */ #inerted = [];
  /** @type {AbortController | null} */ #abort = null;

  /** @returns {boolean} */
  get open() {
    return this.hasAttribute('open');
  }

  /** @returns {void} */
  connectedCallback() {
    this.#toggle = this.querySelector('.menu-toggle');
    const id = this.#toggle?.getAttribute('aria-controls');
    this.#list = id ? document.getElementById(id) : null;
    this.#label = this.querySelector('.menu-toggle__label');
    if (!this.#toggle || !this.#list) return;

    const breakpoint = this.getAttribute('breakpoint') || '48em';
    this.#mq = window.matchMedia(`(max-width: calc(${breakpoint} - 0.01em))`);
    this.#abort = new AbortController();
    const { signal } = this.#abort;

    this.#toggle.addEventListener('click', () => (this.open ? this.close(true) : this.show()), { signal });
    this.#list.addEventListener('click', (event) => {
      if (event.target instanceof Element && event.target.closest('a')) this.close(false);
    }, { signal });
    this.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && this.open) {
        event.preventDefault();
        this.close(true);
      }
    }, { signal });
    this.#mq.addEventListener('change', () => this.#sync(), { signal });
    // A page restored from the back/forward cache must not come back with the menu open.
    window.addEventListener('pageshow', () => this.close(false), { signal });

    this.#sync();
  }

  /** @returns {void} */
  disconnectedCallback() {
    this.close(false);
    this.#abort?.abort();
  }

  /** Opens the full-screen menu (collapsed mode only). @returns {void} */
  show() {
    if (this.open || !this.#mq?.matches || !this.#toggle) return;
    this.setAttribute('open', '');
    this.#toggle.setAttribute('aria-expanded', 'true');
    this.#setLabel('close');
    document.documentElement.classList.add(OPEN_CLASS);
    this.#inertOutside();
    this.#list?.querySelector('a')?.focus();
    this.#emit(true);
  }

  /**
   * Closes the menu.
   * @param {boolean} restoreFocus Move focus back to the toggle.
   * @returns {void}
   */
  close(restoreFocus) {
    if (!this.open) return;
    this.removeAttribute('open');
    this.#toggle?.setAttribute('aria-expanded', 'false');
    this.#setLabel('open');
    document.documentElement.classList.remove(OPEN_CLASS);
    this.#inerted.forEach((node) => { node.inert = false; });
    this.#inerted = [];
    if (restoreFocus) this.#toggle?.focus();
    this.#emit(false);
  }

  /** Switches between inline links and the collapsible menu. @returns {void} */
  #sync() {
    const collapsible = Boolean(this.#mq?.matches);
    this.toggleAttribute('collapsible', collapsible);
    if (this.#toggle) this.#toggle.hidden = !collapsible;
    if (!collapsible) this.close(false);
  }

  /** Marks every element outside this menu as inert, from here up to <body>. @returns {void} */
  #inertOutside() {
    /** @type {HTMLElement} */
    let node = this;
    while (node.parentElement && node !== document.body) {
      for (const sibling of node.parentElement.children) {
        if (sibling !== node && sibling instanceof HTMLElement && !sibling.inert && sibling.tagName !== 'SCRIPT') {
          sibling.inert = true;
          this.#inerted.push(sibling);
        }
      }
      node = node.parentElement;
    }
  }

  /** @param {'open' | 'close'} state @returns {void} */
  #setLabel(state) {
    const text = this.#label?.dataset[state === 'open' ? 'openLabel' : 'closeLabel'];
    if (this.#label && text) this.#label.textContent = text;
  }

  /** @param {boolean} open @returns {void} */
  #emit(open) {
    /** @type {SiteMenuToggleDetail} */
    const detail = { open };
    this.dispatchEvent(new CustomEvent('site-menu:toggle', { detail, bubbles: true }));
  }
}

/** Registers <site-menu> once. @returns {void} */
export function defineSiteMenu() {
  if (!customElements.get('site-menu')) customElements.define('site-menu', SiteMenu);
}
