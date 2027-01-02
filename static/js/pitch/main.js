// Pitch pages (/for/<company>/). Everything works without this file; it adds the
// view transitions. Both elements are exported for use elsewhere.
import { PolicyCheck } from './policy-check.js';
import { CodeTiles } from './code-tiles.js';

customElements.define('policy-check', PolicyCheck);
customElements.define('code-tiles', CodeTiles);
