export interface TabSetChangeDetail {
  /** id of the panel now shown */
  id: string;
}

export declare class TabSet extends HTMLElement {
  /** id of the visible panel, or '' before upgrade */
  readonly selected: string;
  /** Shows the panel with this id and writes it to the URL hash. */
  show(id: string): void;
}

declare global {
  interface HTMLElementTagNameMap {
    'tab-set': TabSet;
  }
  interface HTMLElementEventMap {
    'tab-set:change': CustomEvent<TabSetChangeDetail>;
  }
}

export declare function defineTabSet(): void;
