import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { portfolioTools, registerPortfolio } from './portfolio-tools.mjs';

const read = path => readFileSync(path, 'utf8');
const home = read('public/index.html');
const moduleUrl = home.match(/\/js\/portfolio-tools\.[a-f0-9]+\.js/)[0];
const dataUrl = home.match(/\/portfolio\.[a-f0-9]+\.json/)[0];
const catalog = JSON.parse(read('public' + dataUrl));
const tools = portfolioTools(async () => catalog);
const run = (name, input) => tools.find(t => t.name === name).execute(input);

test('published module and catalog are shared across all portfolio routes', () => {
  assert.equal(read('public' + moduleUrl), read('scripts/portfolio-tools.mjs'));
  const pages = readdirSync('content/work').filter(p => p.endsWith('.md') && p !== '_index.md');
  assert.deepEqual(catalog.projects.map(p => p.slug).sort(), pages.map(p => p.slice(0, -3)).sort());
  for (const url of ['/', '/about/', '/resume/', '/contact/', '/work/', ...catalog.projects.map(p => p.url)]) {
    const html = read('public' + url + 'index.html');
    assert.ok(html.includes(moduleUrl) && html.includes(dataUrl), url);
  }
});

test('read-only résumé tools return public fields', async () => {
  assert.equal(tools.length, 5);
  assert.ok(tools.every(t => t.annotations.readOnlyHint && !t.inputSchema.additionalProperties));
  assert.equal((await run('get_profile')).name, 'Eric Thayer');
  assert.ok((await run('get_experience')).positions.some(p => p.company === 'CoBank'));
  const contact = await run('get_contact_info');
  assert.deepEqual(Object.keys(contact).sort(), ['email', 'links']);
  assert.ok(contact.links.every(link => link.url.startsWith('https://')));
});

test('search supports industry, technology, discipline and exact detail lookup', async () => {
  for (const [query, slug] of [['banking', 'cobank-ds'], ['REACT accessibility', 'univia'], ['motion', 'motion-ui']]) {
    const { projects } = await run('search_projects', { query });
    assert.ok(projects.some(p => p.slug === slug));
  }
  assert.deepEqual(await run('search_projects', { query: 'zzzzzz' }), { projects: [] });
  const { projects } = await run('search_projects');
  assert.equal(projects.length, catalog.projects.length);
  for (const { slug } of projects) {
    const detail = await run('get_case_study', { slug });
    assert.ok(detail.summary && detail.story.length && detail.url === '/work/' + slug + '/');
  }
});

test('rejects missing, malformed, oversized and unexpected inputs', async () => {
  for (const input of [null, [], { query: 1 }, { query: ' ' }, { query: 'a'.repeat(121) }, { url: '/' }]) {
    await assert.rejects(run('search_projects', input), TypeError);
  }
  await assert.rejects(run('get_case_study', {}), TypeError);
  await assert.rejects(run('get_case_study', { slug: '../private' }), RangeError);
  await assert.rejects(run('get_contact_info', { send: true }), TypeError);
});

test('loads lazily, respects cancellation, retries failure and reuses success', async t => {
  const registered = [];
  let attempts = 0;
  const request = t.mock.method(globalThis, 'fetch', async url => {
    assert.equal(url, dataUrl);
    return ++attempts === 1 ? new Response(null, { status: 503 }) : Response.json(catalog);
  });
  await registerPortfolio({ registerTool: tool => registered.push(tool) }, dataUrl);
  assert.equal(registered.length, 5);
  await assert.rejects(registered[0].execute({}, { signal: AbortSignal.abort() }), { name: 'AbortError' });
  assert.equal(request.mock.callCount(), 0);
  await assert.rejects(registered[0].execute(), /unavailable/);
  assert.deepEqual(await registered[0].execute(), catalog.profile);
  assert.deepEqual(await registered[1].execute(), catalog.experience);
  assert.equal(request.mock.callCount(), 2);
});

test('failed registration rolls back the partial set', async () => {
  const signals = [];
  await assert.rejects(registerPortfolio({
    async registerTool(tool, { signal }) {
      signals.push(signal);
      if (signals.length === 2) throw new Error('blocked');
    },
  }, dataUrl), /blocked/);
  assert.ok(signals.every(s => s.aborted));
});

test('the published motion reel has its video and no unfinished copy', () => {
  const html = read('public/demo/index.html');
  assert.match(html, /player\.vimeo\.com\/video\/143960525/);
  assert.ok(html.includes('Hire Me'));
  assert.doesNotMatch(html, /placeholder[:-]/i);
});
