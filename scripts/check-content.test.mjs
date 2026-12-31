import test from 'node:test';
import assert from 'node:assert/strict';
import { checkFrontMatter, checkPage, checkSectionIds } from './check-content.mjs';
import { deadReason, outboundLinks } from './check-links.mjs';
import { tags } from './lib-html.mjs';

const GOOD = `+++
title = "A"
headline = "A"
tagline = "T"
summary = "S"
when = "2026"
role = "R"
stack = ["X"]
color = "#fff"
weight = 1
image = "/images/a.webp"
imageAlt = "A picture"
[[gallery]]
  src = "/images/b.webp"
  alt = "Another"
+++
`;
const all = () => true;

test('a complete case study passes', () => assert.deepEqual(checkFrontMatter(GOOD, all), []));

test('empty and missing fields are named', () => {
  const text = GOOD.replace('summary = "S"', 'summary = ""   # to do').replace('stack = ["X"]', 'stack = []').replace('imageAlt = "A picture"\n', '');
  assert.deepEqual(checkFrontMatter(text, all), ['needs summary', 'needs stack', 'needs imageAlt']);
});

test('missing files and gallery alt text are caught', () => {
  assert.deepEqual(checkFrontMatter(GOOD.replace('  alt = "Another"\n', ''), file => file !== '/images/b.webp'),
    ['src points at a missing file: /images/b.webp', 'a gallery picture needs alt']);
});

test('a page needs a description, a preview picture, alt text and working links', () => {
  const html = '<html><title>T</title><img src=/x.png><a href=/gone/>x</a><a href=#top>y</a><a href="https://other.site/">z</a></html>';
  assert.deepEqual(checkPage({ url: '/', html }, path => path !== '/gone/'),
    ['has no description', 'has no link preview picture', 'image has no alt: /x.png', 'broken link: /gone/']);
});

test('pages kept out of search skip the search checks', () => {
  assert.deepEqual(checkPage({ url: '/', html: '<html><meta name=robots content=noindex></html>' }, all), []);
});

test('tags reads quoted, bare and empty attributes, and ignores comments and scripts', () => {
  assert.deepEqual(tags(`<!-- <img src=no> --><script>"<img src=no>"</script><img src=a.png alt><img src="b.png" alt='x > y'>`, 'img'),
    [{ src: 'a.png', alt: '' }, { src: 'b.png', alt: 'x > y' }]);
});

test('outbound links are grouped by address', () => {
  const html = '<html><a href=//a.com/x#1>1</a><a href=https://a.com/x>2</a><a href=/in/>3</a></html>';
  assert.deepEqual([...outboundLinks([{ url: '/', html }, { url: '/b/', html }])], [['https://a.com/x', ['/', '/b/']]]);
});

test('only a clear "gone" counts as dead', async () => {
  const status = code => async () => ({ status: code });
  assert.equal(await deadReason('x', status(404)), '404');
  assert.equal(await deadReason('x', status(410)), '410');
  for (const code of [200, 403, 429, 500, 999]) assert.equal(await deadReason('x', status(code)), null);
  assert.equal(await deadReason('x', async () => { throw Object.assign(new Error(), { cause: { code: 'ENOTFOUND' } }); }), 'domain not found');
  assert.equal(await deadReason('x', async () => { throw new Error('timeout'); }), null);
});

test('section headings need their own id', () => {
  assert.deepEqual(checkSectionIds('<main><h2 id="career">Career</h2><h2 class="sr-only">Hidden</h2></main><footer><h2>Contact</h2></footer>'), []);
  assert.deepEqual(checkSectionIds('<main><h2 class=h3>Results</h2></main>'), ['section heading needs an id: Results']);
  assert.deepEqual(checkSectionIds('<main><h2 id=a>One</h2><h2 id=a>Two</h2></main>'), ['two section headings share the id a']);
});
