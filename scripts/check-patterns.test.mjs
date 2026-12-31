import assert from 'node:assert/strict';
import test from 'node:test';
import { checkPattern, checkRawColors, countRawColors } from './check-patterns.mjs';

test('counts raw colors, not ids, comments or data URIs', () => {
  assert.equal(countRawColors('a { color: #639; background: linear-gradient(#FFF, #1c3d5a); }'), 3);
  assert.equal(countRawColors('#main { color: var(--color-ink) } #add .b { gap: 0 }'), 0);
  assert.equal(countRawColors('a { color: red } // was #3392a8\n/* #fff */'), 0);
  assert.equal(countRawColors(`a { mask: url("data:image/svg+xml,fill='#fff' ") }`), 0);
  assert.equal(countRawColors('.x { @include p(#0B1F4B, #2F6FED); }'), 2);
});

test('a stylesheet may lose raw colors but not gain them', () => {
  assert.deepEqual(checkRawColors({ 'a.css': 2 }, { 'a.css': 3 }), []);
  assert.equal(checkRawColors({ 'a.css': 4 }, { 'a.css': 3 }).length, 1);
  assert.equal(checkRawColors({ 'new.css': 1 }, {}).length, 1);
});

const everything = { file: () => true, page: () => true, token: () => true };
const good = `+++
headline = "Buttons"
subtitle = "Show the next step."
description = "Buttons: show the next step."
group = "Actions"
outputs = ["HTML", "example"]
use = [
  "The next step",
]
avoid = [
  "Links in a sentence",
]
sources = [
  "a.scss",
]
usedOn = [
  ["Home", "/"],
]

[[rules]]
  rule = "Name the result."
  why = "Use --color-ink."
+++
`;

test('a complete pattern passes', () => {
  assert.deepEqual(checkPattern('buttons', good, everything), []);
});

test('missing usage, rules and an example are named', () => {
  const bare = '+++\nheadline = "Buttons"\nuse = []\n+++\n';
  const problems = checkPattern('buttons', bare, everything);
  for (const want of ['needs subtitle', 'needs use', 'needs avoid', 'needs a rule', 'needs sources']) assert.ok(problems.includes(want), want);
  assert.ok(problems.some(problem => problem.startsWith('needs an example')));
});

test('files, pages and tokens that are gone are named', () => {
  const nothing = { file: () => false, page: () => false, token: () => false };
  assert.deepEqual(checkPattern('buttons', good, nothing), [
    'source is missing: a.scss', 'usedOn page is missing: /', 'token is missing: --color-ink', 'has no example partial',
  ]);
});
