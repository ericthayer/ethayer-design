import { addSectionLinks, settleOnSection } from './links.js';

for (const main of document.querySelectorAll('main')) addSectionLinks(main);
settleOnSection();
