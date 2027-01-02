// Pitch pages (/for/<company>/) are for people with the link. These keep every
// one of them out of search and lists, and its data complete.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const pages = readdirSync('content/for').filter(file => file.endsWith('.md') && file !== '_index.md');

test('there is no page that lists the pitches', () => {
  assert.match(readFileSync('content/for/_index.md', 'utf8'), /\[_build\]\s+render = "never"\s+list = "never"/);
});

for (const file of pages) {
  const matter = readFileSync(`content/for/${file}`, 'utf8');
  const pitch = matter.match(/^pitch = "([^"]+)"/m)?.[1];

  test(`${file} is unlisted`, () => {
    assert.match(matter, /^noindex = true/m);
    assert.match(matter, /^\[_build\][\s\S]*?list = "never"/m);
  });

  test(`${file} has its data, pictures and sources`, () => {
    const path = `data/pitches/${pitch}.toml`;
    assert.ok(existsSync(path), `needs ${path}`);
    const data = readFileSync(path, 'utf8');
    for (const [, src] of data.matchAll(/^(?:src|image|photo) = "(\/[^"]+)"/gm)) {
      assert.ok(existsSync(`static${src}`), `missing picture: ${src}`);
    }
    for (const kind of ['policy.checks', 'audiences.items', 'traits.items']) {
      for (const block of data.split(`[[${kind}]]`).slice(1)) {
        const body = block.split(/^\[/m)[0];
        assert.match(body, /^source = "[^"]+"/m, `a [[${kind}]] entry needs a source`);
      }
    }
    if (/^sections = .*"idea"/m.test(data)) assert.ok(existsSync(`layouts/partials/pitch/ideas/${pitch}.html`), 'needs its idea partial');
  });
}
