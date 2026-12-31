#!/usr/bin/env node
// Checks the built site for mistakes that are easy to make while writing.
// Run `npm run build` first. Prints one line per problem; exits 1 if any.
//
//   case studies   required front matter is filled in and pictures exist
//   every page     title, description, link preview picture, image alt text
//                  internal links that lead somewhere, and a linkable id
//                  on every section heading
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { readPages, tags } from './lib-html.mjs';

const REQUIRED = ['title', 'headline', 'tagline', 'summary', 'when', 'role', 'stack', 'color', 'weight', 'image', 'imageAlt'];
const SITE = 'https://ethayer.design';
// Abandoned pages nothing links to, due to be removed. Delete each entry with its page.
const RETIRING = ['/temp/', '/prototypes/'];

/** Problems in one case study's front matter. */
export function checkFrontMatter(text, isFile) {
  const matter = text.split(/^\+\+\+\s*$/m)[1] ?? '';
  const top = matter.split(/^\s*\[/m)[0]; // before the first table
  const problems = [];
  for (const key of REQUIRED) {
    const value = top.match(new RegExp(`^${key}\\s*=\\s*(.*)$`, 'm'))?.[1].replace(/\s+#.*$/, '').trim();
    if (!value || value === '""' || value === '[]') problems.push(`needs ${key}`);
  }
  for (const [, key, file] of matter.matchAll(/^\s*(image|phone|cardImage|src|slice|video|videoMp4)\s*=\s*"(\/[^"]+)"/gm)) {
    if (!isFile(file)) problems.push(`${key} points at a missing file: ${file}`);
  }
  for (const block of matter.split(/^\s*\[\[gallery\]\]\s*$/m).slice(1)) {
    if (!/^\s*alt\s*=\s*"[^"]+"/m.test(block.split(/^\s*\[\[/m)[0])) problems.push('a gallery picture needs alt');
  }
  return problems;
}

/** Problems in one built page. */
export function checkPage({ url, html }, leadsSomewhere) {
  const problems = [];
  const metas = tags(html, 'meta');
  const meta = name => metas.find(m => (m.name ?? m.property) === name)?.content;
  if (!meta('robots')?.includes('noindex')) {
    if (!html.match(/<title>([^<]+)<\/title>/)) problems.push('has no title');
    if (!meta('description')) problems.push('has no description');
    const picture = meta('og:image');
    if (!picture) problems.push('has no link preview picture');
    else if (picture.startsWith(SITE) && !leadsSomewhere(picture.slice(SITE.length))) problems.push(`link preview picture is missing: ${picture}`);
  }
  for (const image of tags(html, 'img')) {
    if (!('alt' in image)) problems.push(`image has no alt: ${image.src}`);
  }
  problems.push(...checkSectionIds(html));
  const targets = ['a', 'link', 'img', 'script', 'source', 'video'].flatMap(name =>
    tags(html, name).flatMap(t => [t.href, t.src, t.poster]).filter(Boolean));
  for (const target of new Set(targets)) {
    const { origin, pathname } = new URL(target, SITE + url);
    if (origin === SITE && !leadsSomewhere(decodeURIComponent(pathname))) problems.push(`broken link: ${target}`);
  }
  return problems;
}

/** Section headings can be shared by link, so each visible one needs its own id. */
export function checkSectionIds(html) {
  const main = html.match(/<main[\s>][\s\S]*<\/main>/)?.[0] ?? '';
  const problems = [];
  const seen = new Set();
  for (const [, attributes, text] of main.matchAll(/<h2([^>]*)>([\s\S]*?)<\/h2>/g)) {
    if (/sr-only/.test(attributes)) continue;
    const id = attributes.match(/\sid="?([^"\s>]+)/)?.[1];
    const name = text.replace(/<[^>]+>/g, '').trim();
    if (!id) problems.push(`section heading needs an id: ${name}`);
    else if (seen.has(id)) problems.push(`two section headings share the id ${id}`);
    seen.add(id);
  }
  return problems;
}

export function checkSite(root = '.') {
  const out = join(root, 'public');
  if (!existsSync(join(out, 'index.html'))) throw new Error('Build the site first: npm run build');
  const redirects = new Set(readFileSync(join(out, '_redirects'), 'utf8').split('\n').map(line => line.split(/\s+/)[0]));
  const leadsSomewhere = path => redirects.has(path) || existsSync(join(out, path.endsWith('/') ? path + 'index.html' : path));
  const report = [];
  for (const section of ['work', 'clients']) {
    for (const file of readdirSync(join(root, 'content', section))) {
      if (!file.endsWith('.md') || file === '_index.md') continue;
      const source = readFileSync(join(root, 'content', section, file), 'utf8');
      if (/^draft\s*=\s*true/m.test(source.split(/^\s*\[/m)[0])) continue;
      for (const problem of checkFrontMatter(source, path => existsSync(join(root, 'static', path)))) {
        report.push(`content/${section}/${file} ${problem}`);
      }
    }
  }
  for (const page of readPages(out)) {
    if (RETIRING.some(path => page.url.startsWith(path))) continue;
    for (const problem of checkPage(page, leadsSomewhere)) report.push(`${page.url} ${problem}`);
  }
  return report;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const report = checkSite();
  report.forEach(line => console.log(line));
  console.log(report.length ? `\n${report.length} to fix.` : 'Content checks passed.');
  process.exitCode = report.length ? 1 : 0;
}
