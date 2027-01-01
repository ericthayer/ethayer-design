import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const levels = {
  foundations: ['color', 'type', 'space-and-motion'],
  components: ['buttons', 'tabs', 'pager', 'poster-card', 'screen-tile', 'screenshot-plate', 'pull-quote'],
  patterns: ['page-banner', 'main-menu', 'process-section', 'quote-strip', 'contact-form', 'dialog'],
};

const read = path => readFileSync(path, 'utf8');
const source = read('layouts/partials/1_elements/pattern-cover.html');

test('each current Library card has a unique, limited-palette print', () => {
  const slugs = [...source.matchAll(/\beq \$slug "([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(slugs).size, slugs.length, 'cover slugs must be unique');
  for (const slug of Object.values(levels).flat()) assert.ok(slugs.includes(slug), slug);
  // Project posters use literal paper and ink colors inside the artwork, not
  // UI theme tokens. Keep the new covers similarly restrained: at most three
  // distinct ink colors plus the paper field, with no placeholder typography.
  const prints = source.split(/\{\{- (?:if|else if) eq \$slug "[^"]+" -\}\}/).slice(1);
  assert.equal(prints.length, slugs.length);
  for (const [i, print] of prints.entries()) {
    const palette = new Set([...print.matchAll(/(?:fill|stroke)="(#[\da-f]{6})"/gi)].map(match => match[1]));
    assert.ok(palette.size >= 2 && palette.size <= 4, `palette: ${slugs[i]}`);
    assert.doesNotMatch(print, /<text\b/, `placeholder text: ${slugs[i]}`);
  }
  assert.match(source, /pattern-art\.html" \.Params\.art/, 'future patterns keep their instructional art');
});

function checkWall(path, expected) {
  const html = read(path);
  const cards = [...html.matchAll(/<li\b[^>]*\bclass=(?:"plib-tile"|'plib-tile'|plib-tile)(?=[\s>])[^>]*>([\s\S]*?)<\/li>/g)]
    .map(match => match[1]);
  const coverCount = [...html.matchAll(/<svg\b[^>]*\bplib-cover\b[^>]*>/g)].length;
  let coversInCards = 0;
  const found = new Set();
  for (const card of cards) {
    const href = card.match(/\bhref=(?:"([^"]+)"|'([^']+)'|([^\s>]+))/);
    assert.ok(href, 'every tile links to its page');
    const slug = (href[1] ?? href[2] ?? href[3]).split('/').filter(Boolean).at(-1);
    const svg = card.match(/<svg\b[^>]*\bplib-cover\b[^>]*>/)?.[0];
    if (svg) coversInCards++;
    if (!expected.includes(slug)) continue; // future patterns can fall back
    assert.ok(svg, `missing cover: ${slug}`);
    assert.match(svg, /\baria-hidden=(?:"true"|'true'|true)(?=[\s>])/);
    assert.match(svg, /\bfocusable=(?:"false"|'false'|false)(?=[\s>])/);
    found.add(slug);
  }
  assert.deepEqual([...found].sort(), [...expected].sort());
  assert.equal(coverCount, coversInCards, 'editorial covers must not replace teaching diagrams');
}

test('built Library and level pages render decorative covers only inside tiles', () => {
  checkWall('public/library/index.html', Object.values(levels).flat());
  for (const [level, slugs] of Object.entries(levels)) {
    checkWall(`public/library/${level}/index.html`, slugs);
  }
});
