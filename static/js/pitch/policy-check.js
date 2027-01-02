// <policy-check>: the role as SQL, until it runs. Then each condition morphs into
// the requirement it stands for, with the proof beside it.
//
// It runs on the button, or by itself once someone scrolls past the middle of it:
// nobody should miss the proof because they didn't press something.
import { withTransition } from './transition.js';

export class PolicyCheck extends HTMLElement {
  /** @type {IntersectionObserver | null} */ #observer = null;
  /** @type {AbortController | null} */ #abort = null;

  /** @returns {boolean} */
  get passed() {
    return this.hasAttribute('data-passed');
  }

  /** @returns {void} */
  connectedCallback() {
    const button = this.#button();
    if (!button) return;
    button.hidden = false;
    this.#abort = new AbortController();
    button.addEventListener('click', () => this.toggle(), { signal: this.#abort.signal });
    // Fires when the end of the SQL rises above the lower third of the screen after a scroll.
    this.#observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting && scrollY > 80 && !this.passed) this.toggle();
    }, { rootMargin: '0px 0px -35% 0px' });
    const end = this.querySelector('.policy__sql--end');
    if (end) this.#observer.observe(end);
  }

  /** @returns {void} */
  disconnectedCallback() {
    this.#observer?.disconnect();
    this.#abort?.abort();
  }

  /** Swaps the SQL for the proof, or back. @returns {Promise<void>} */
  async toggle() {
    this.#observer?.disconnect(); // it runs by itself once; after that it's the reader's
    this.setAttribute('data-morphing', '');
    await withTransition(() => {
      const passed = this.toggleAttribute('data-passed');
      const button = this.#button();
      const status = /** @type {HTMLElement | null} */ (this.querySelector('[role=status]'));
      if (button) button.textContent = (passed ? this.dataset.again : this.dataset.run) ?? '';
      if (status) status.textContent = passed ? status.dataset.passed ?? '' : '';
    });
    this.removeAttribute('data-morphing');
  }

  /** @returns {HTMLButtonElement | null} */
  #button() {
    return this.querySelector('[data-run-button]');
  }
}
