import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { linkEvent } from '../static/js/analytics/events.js';

const HOME = 'https://ethayer.design';
const link = (href, { download = false, inProject = false } = {}) => {
  const { protocol, origin, host, pathname } = new URL(href, HOME);
  return { protocol, origin, host, pathname, hasAttribute: name => name === 'download' && download, closest: () => (inProject ? {} : null) };
};

test('counts résumé downloads, email clicks and project visits', () => {
  assert.deepEqual(linkEvent(link('/files/r.pdf', { download: true }), HOME), { name: 'resume-download' });
  assert.deepEqual(linkEvent(link('mailto:a@b.co'), HOME), { name: 'email-click' });
  assert.deepEqual(linkEvent(link('https://univia.help/a?token=1#x', { inProject: true }), HOME),
    { name: 'project-visit', data: { to: 'univia.help/a' } });
});

test('ignores links inside the site and outside projects', () => {
  assert.equal(linkEvent(link('/work/univia/', { inProject: true }), HOME), null);
  assert.equal(linkEvent(link('https://www.linkedin.com/in/x/'), HOME), null);
});

test('the tracker loads only when a website ID is set, and never records names from links', () => {
  const on = /websiteId\s*=\s*"[^"]+"/.test(readFileSync('config.toml', 'utf8'));
  assert.equal(readFileSync('public/index.html', 'utf8').includes('data-website-id'), on);
  assert.match(readFileSync('layouts/partials/scripts/analytics-js.html', 'utf8'), /data-exclude-hash="true"/);
});
