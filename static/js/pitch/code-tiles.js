// <code-tiles>: links that open their code in a dialog, which grows out of the
// tile and shrinks back into it. Without this they lead to the file on GitHub.
import { withTransition } from './transition.js';

const NAME = 'tile';

export class CodeTiles extends HTMLElement {
  /** @type {AbortController | null} */ #abort = null;

  /** @returns {void} */
  connectedCallback() {
    this.#abort = new AbortController();
    const { signal } = this.#abort;
    for (const tile of /** @type {NodeListOf<HTMLAnchorElement>} */ (this.querySelectorAll('a[data-dialog]'))) {
      const dialog = document.getElementById(tile.dataset.dialog ?? '');
      if (!(dialog instanceof HTMLDialogElement)) continue;
      tile.setAttribute('role', 'button');
      tile.setAttribute('aria-haspopup', 'dialog');
      tile.addEventListener('click', (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return; // still a link
        event.preventDefault();
        this.#open(tile, dialog);
      }, { signal });
      tile.addEventListener('keydown', (event) => {
        if (event.key === ' ') { event.preventDefault(); tile.click(); }
      }, { signal });
      // Every way out goes through #close, so each one gets the morph.
      dialog.addEventListener('submit', (event) => { event.preventDefault(); this.#close(tile, dialog); }, { signal });
      dialog.addEventListener('cancel', (event) => { event.preventDefault(); this.#close(tile, dialog); }, { signal });
      dialog.addEventListener('click', (event) => { if (event.target === dialog) this.#close(tile, dialog); }, { signal });
    }
  }

  /** @returns {void} */
  disconnectedCallback() {
    this.#abort?.abort();
  }

  /** @param {HTMLElement} tile @param {HTMLDialogElement} dialog @returns {Promise<void>} */
  async #open(tile, dialog) {
    tile.style.viewTransitionName = NAME;
    await withTransition(() => {
      tile.style.viewTransitionName = '';
      dialog.style.viewTransitionName = NAME;
      dialog.showModal();
    });
    dialog.style.viewTransitionName = '';
  }

  /** @param {HTMLElement} tile @param {HTMLDialogElement} dialog @returns {Promise<void>} */
  async #close(tile, dialog) {
    if (!dialog.open) return;
    dialog.style.viewTransitionName = NAME;
    await withTransition(() => {
      dialog.close(); // returns focus to the tile
      dialog.style.viewTransitionName = '';
      tile.style.viewTransitionName = NAME;
    });
    tile.style.viewTransitionName = '';
  }
}
