// Types for <site-menu> (static/js/site-menu/element.js).

export interface SiteMenuToggleDetail {
  /** True when the full-screen menu just opened. */
  open: boolean;
}

export interface SiteMenuElement extends HTMLElement {
  readonly open: boolean;
  show(): void;
  close(restoreFocus: boolean): void;
}

declare global {
  interface HTMLElementTagNameMap {
    'site-menu': SiteMenuElement;
  }
  interface HTMLElementEventMap {
    'site-menu:toggle': CustomEvent<SiteMenuToggleDetail>;
  }
}
