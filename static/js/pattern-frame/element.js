// <pattern-frame>: fits an example's <iframe> to its content and lets the reader
// see it at phone width. Light DOM; the markup comes from pattern-frame.html.
// Without it the iframe keeps its CSS height and scrolls.

export class PatternFrame extends HTMLElement {
  /** @type {HTMLIFrameElement | null} */ #frame = null;
  /** @type {AbortController | null} */ #abort = null;
  /** @type {ResizeObserver | null} */ #sizes = null;

  /** @returns {void} */
  connectedCallback() {
    this.#frame = this.querySelector('iframe');
    if (!this.#frame) return;
    this.#abort = new AbortController();
    const { signal } = this.#abort;
    this.#frame.addEventListener('load', () => this.#watch(), { signal });
    this.#watch(); // it may have loaded before this script did

    const widths = this.querySelector('[role="group"]');
    widths?.removeAttribute('hidden');
    widths?.addEventListener('click', (event) => {
      const button = event.target instanceof Element ? event.target.closest('button') : null;
      if (button) this.#resize(button);
    }, { signal });
  }

  /** @returns {void} */
  disconnectedCallback() {
    this.#abort?.abort();
    this.#sizes?.disconnect();
  }

  /** Follows the height of the example, which changes with its width and its own controls. @returns {void} */
  #watch() {
    const stage = this.#frame?.contentDocument?.querySelector('.plib-stage');
    if (!stage || !this.#frame) return;
    this.#sizes?.disconnect();
    this.#sizes = new ResizeObserver(() => {
      const height = Math.ceil(stage.getBoundingClientRect().height);
      if (height && this.#frame) this.#frame.style.height = `${height}px`;
    });
    this.#sizes.observe(stage);
  }

  /** @param {HTMLButtonElement} button @returns {void} */
  #resize(button) {
    const { width } = button.dataset;
    if (this.#frame) this.#frame.style.maxWidth = width ? `${width}px` : '';
    for (const each of this.querySelectorAll('button[data-width]')) {
      each.setAttribute('aria-pressed', String(each === button));
    }
  }
}

/** Registers <pattern-frame> once. @param {string} [tag] @returns {void} */
export function definePatternFrame(tag = 'pattern-frame') {
  if (!customElements.get(tag)) customElements.define(tag, PatternFrame);
}
