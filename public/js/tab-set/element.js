// <tab-set>: progressive tabs over server-rendered panels.
// Light DOM, framework-free. Without JS every panel stays visible, stacked in source order.
// The tab list goes into an optional [data-tab-list-slot] child (for layout), else first.
//
//   <tab-set label="Work">
//     <section id="clients" class="tab-set__panel" data-tab-label="Client Work">…</section>
//     …
//   </tab-set>
//
// On upgrade it builds a role="tablist" of buttons from each panel's data-tab-label,
// shows one panel at a time (panels hold links, so they get no tabindex of their own) and follows the WAI-ARIA tabs pattern: roving tabindex,
// Left/Right arrows (wrapping), Home and End, automatic activation.
// A panel's optional data-tab-count adds "12 projects" to its tab.
// The list carries --tabs (how many) and --tab (which one) for the sliding fill in CSS, and
// the element gets a "changed" attribute once someone switches, so only then do panels animate.
// The URL hash picks the starting tab, either a panel id (/work/#clients) or any element
// inside a panel. Changing tabs updates the hash with history.replaceState (no scroll jump).
// Emits `tab-set:change` with `detail: { id }`.
/** @typedef {import('./types').TabSetChangeDetail} TabSetChangeDetail */

let uid = 0;

export class TabSet extends HTMLElement {
  /** @type {HTMLElement[]} */ #panels = [];
  /** @type {HTMLButtonElement[]} */ #tabs = [];
  /** @type {AbortController | null} */ #abort = null;

  /** @returns {string} */
  get selected() {
    return this.#panels.find((p) => !p.hidden)?.id ?? '';
  }

  /** @returns {void} */
  connectedCallback() {
    if (this.#tabs.length) return;
    this.#panels = /** @type {HTMLElement[]} */ (
      Array.from(this.children).filter((el) => el instanceof HTMLElement && el.dataset.tabLabel && el.id)
    );
    if (this.#panels.length < 2) return;

    const list = document.createElement('div');
    list.className = 'tab-set__list';
    list.setAttribute('role', 'tablist');
    list.setAttribute('aria-label', this.getAttribute('label') || 'Sections');

    const prefix = `tab-set-${++uid}`;
    this.#tabs = this.#panels.map((panel, i) => {
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'tab-set__tab';
      tab.id = `${prefix}-tab-${i}`;
      tab.textContent = panel.dataset.tabLabel ?? '';
      if (panel.dataset.tabCount) {
        const count = document.createElement('span');
        count.className = 'tab-set__count';
        const unit = document.createElement('span');
        unit.className = 'sr-only';
        unit.textContent = ' projects';
        count.append(panel.dataset.tabCount, unit);
        tab.append(' ', count);
      }
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', panel.id);
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
      list.appendChild(tab);
      return tab;
    });

    list.style.setProperty('--tabs', String(this.#tabs.length));

    const slot = this.querySelector('[data-tab-list-slot]');
    if (slot) slot.appendChild(list);
    else this.prepend(list);
    this.#abort = new AbortController();
    const { signal } = this.#abort;
    list.addEventListener('click', (e) => this.#onClick(e), { signal });
    list.addEventListener('keydown', (e) => this.#onKey(e), { signal });
    window.addEventListener('hashchange', () => this.#fromHash(false), { signal });

    this.setAttribute('ready', '');
    if (!this.#fromHash(true)) this.#select(0, false, false);
  }

  /** @returns {void} */
  disconnectedCallback() {
    this.#abort?.abort();
    this.#abort = null;
  }

  /**
   * Selects the panel with this id.
   * @param {string} id
   * @returns {void}
   */
  show(id) {
    const i = this.#panels.findIndex((p) => p.id === id);
    if (i > -1) this.#select(i, false, true);
  }

  /**
   * @param {boolean} initial
   * @returns {boolean} whether the hash matched a panel
   */
  #fromHash(initial) {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return false;
    const target = document.getElementById(id);
    const i = target ? this.#panels.findIndex((p) => p === target || p.contains(target)) : -1;
    if (i < 0) return false;
    this.#select(i, false, false);
    if (initial && target !== this.#panels[i]) requestAnimationFrame(() => target?.scrollIntoView());
    return true;
  }

  /** @param {MouseEvent} e @returns {void} */
  #onClick(e) {
    const tab = /** @type {HTMLElement} */ (e.target).closest('[role="tab"]');
    const i = this.#tabs.indexOf(/** @type {HTMLButtonElement} */ (tab));
    if (i > -1) this.#select(i, true, true); // Safari doesn't focus a clicked button; the arrow keys need it
  }

  /** @param {KeyboardEvent} e @returns {void} */
  #onKey(e) {
    const current = this.#tabs.indexOf(/** @type {HTMLButtonElement} */ (document.activeElement));
    if (current < 0) return;
    const last = this.#tabs.length - 1;
    /** @type {Record<string, number>} */
    const moves = {
      ArrowRight: current === last ? 0 : current + 1,
      ArrowLeft: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    };
    if (!(e.key in moves)) return;
    e.preventDefault();
    this.#select(moves[e.key], true, true);
  }

  /**
   * @param {number} index
   * @param {boolean} focus move focus to the tab
   * @param {boolean} updateHash write the panel id to the URL
   * @returns {void}
   */
  #select(index, focus, updateHash) {
    this.#tabs.forEach((tab, i) => {
      const on = i === index;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      this.#panels[i].hidden = !on;
    });
    this.#tabs[index].parentElement?.style.setProperty('--tab', String(index));
    if (updateHash) this.setAttribute('changed', '');
    if (focus) this.#tabs[index].focus();
    const id = this.#panels[index].id;
    if (updateHash && location.hash !== `#${id}`) history.replaceState(null, '', `#${id}`);
    /** @type {CustomEvent<TabSetChangeDetail>} */
    const evt = new CustomEvent('tab-set:change', { detail: { id }, bubbles: true });
    this.dispatchEvent(evt);
  }
}

/** @returns {void} */
export function defineTabSet() {
  if (!customElements.get('tab-set')) customElements.define('tab-set', TabSet);
}
