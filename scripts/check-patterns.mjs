#!/usr/bin/env node
// Keeps the pattern library true and the stylesheets on tokens.
// Run `npm run build` first. Prints one line per problem; exits 1 if any.
//
//   pattern pages  the pictures, rules and example are there; captions stay
//                  short; the files, pages and tokens they name exist
//   stylesheets    no file gains raw hex colors over pattern-baseline.json
//
// `--accept` rewrites the baseline from what the stylesheets hold now.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { checkPage } from './check-content.mjs';

const BASELINE = 'scripts/pattern-baseline.json';
const COMPONENTS = 'layouts/partials/2_components';
// Where raw colors belong: the tokens themselves and the banner palettes.
const PALETTES = ['static/css/scss/utilities/_tokens.scss', 'static/css/scss/components/_hero-palettes.scss'];

/** Raw hex colors in a stylesheet, outside comments and url(). */
export function countRawColors(css) {
  const code = css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/g, '')
    .replace(/(^|\s)\/\/.*$/gm, '$1');
  // A color follows a separator and isn't a selector: `#id {` or `#id .child`.
  return [...code.matchAll(/[:\s,(]#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{3,4})(?=[\s;,)}!])(?![^;{}]*\{)/gi)].length;
}

/** Files that hold more raw colors than they are allowed. */
export function checkRawColors(counts, allowed) {
  return Object.entries(counts)
    .filter(([file, count]) => count > (allowed[file] ?? 0))
    .map(([file, count]) => `${file} has ${count} raw colors, up from ${allowed[file] ?? 0}. Use a token (/patterns/foundations/color/), or run: npm run patterns:accept`);
}

const list = (matter, key) => {
  const body = matter.match(new RegExp(`^${key}\\s*=\\s*\\[([\\s\\S]*?)^\\]`, 'm'))?.[1] ?? '';
  return [...body.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map(match => match[1]);
};

/** The most words a rule's caption may have. The picture does the explaining. */
export const CAPTION_WORDS = 4;
/** The most words the reason under it may have. */
export const REASON_WORDS = 15;

/** Problems in a page's rules: each one is two pictures, a description of them, a short caption and a reason. */
export function checkRules(matter) {
  const rules = matter.split(/^\[\[rules\]\]\s*$/m).slice(1).map(block => block.split(/^\[/m)[0]);
  if (!rules.length) return ['needs a rule'];
  return rules.flatMap((block) => {
    const value = key => block.match(new RegExp(`^\\s*${key}\\s*=\\s*"((?:[^"\\\\]|\\\\.)*)"`, 'm'))?.[1].trim() ?? '';
    const caption = value('rule');
    const name = `rule "${caption}"`;
    const problems = ['rule', 'why', 'alt', 'do', 'dont'].filter(key => !value(key)).map(key => `${name} needs ${key}`);
    const words = caption.split(/\s+/).length;
    if (words > CAPTION_WORDS) problems.push(`${name} has ${words} words. Draw more and say it in ${CAPTION_WORDS}`);
    const reason = value('why').split(/\s+/).length;
    if (reason > REASON_WORDS) problems.push(`${name} has a reason of ${reason} words. Keep it to ${REASON_WORDS}`);
    return problems;
  });
}

const hasText = (matter, key) => new RegExp(`^${key}\\s*=\\s*"[^"]`, 'm').test(matter);

/** The files a pattern names as its source. */
export const sourcesOf = text => list(text, 'sources');

/** Problems in one pattern's page. `has` answers for files, site addresses and tokens. */
export function checkPattern(name, text, has) {
  const matter = text.split(/^\+\+\+\s*$/m)[1] ?? '';
  const problems = [];
  for (const key of ['headline', 'subtitle', 'intro', 'description', 'art']) {
    if (!hasText(matter, key)) problems.push(`needs ${key}`);
  }
  if (!list(matter, 'sources').length) problems.push('needs sources');
  problems.push(...checkRules(matter));
  for (const file of list(matter, 'sources')) if (!has.file(file)) problems.push(`source is missing: ${file}`);
  for (const path of list(matter, 'usedOn').filter(item => item.startsWith('/'))) {
    if (!has.page(path)) problems.push(`usedOn page is missing: ${path}`);
  }
  for (const token of new Set(text.match(/--(?:color|space|text|font|weight|radius|duration|ease|leading|touch)[\w-]*/g))) {
    if (!has.token(token)) problems.push(`token is missing: ${token}`);
  }
  const framed = /^outputs\s*=.*"example"/m.test(matter);
  if (framed && !has.file(`layouts/partials/patterns/${name}.html`)) problems.push('has no example partial');
  if (!framed && !/^\[live\]/m.test(matter) && !/^\[\[tokenGroups\]\]/m.test(matter)) problems.push('needs an example, a [live] link or tokenGroups');
  return problems;
}

function stylesheets(root) {
  const counts = {};
  const files = ['static/css', 'static/js'].flatMap(folder => // some components keep their styles beside their script
    readdirSync(join(root, folder), { recursive: true }).map(file => `${folder}/${file.replaceAll('\\', '/')}`).sort());
  for (const file of files) {
    if (!/\.(css|scss)$/.test(file) || /\/(plugins|libs|styleguide)\//.test(file) || PALETTES.includes(file)) continue;
    const count = countRawColors(readFileSync(join(root, file), 'utf8'));
    if (count) counts[file] = count;
  }
  return counts;
}

export function checkLibrary(root = '.') {
  const out = join(root, 'public');
  if (!existsSync(join(out, 'patterns/index.html'))) throw new Error('Build the site first: npm run build');
  const tokens = readFileSync(join(root, PALETTES[0]), 'utf8');
  const page = path => existsSync(join(out, path.endsWith('/') ? `${path}index.html` : path));
  const has = {
    file: path => existsSync(join(root, path)),
    page,
    token: name => tokens.includes(`${name}:`),
  };
  const index = readFileSync(join(root, 'content/patterns/_index.md'), 'utf8');
  const problems = checkRules(index.split(/^\+\+\+\s*$/m)[1] ?? '').map(problem => `content/patterns/_index.md ${problem}`);
  const documented = new Set();
  const files = readdirSync(join(root, 'content/patterns'), { recursive: true }).map(file => file.replaceAll('\\', '/')).sort();
  for (const file of files) {
    if (!file.endsWith('.md') || file === '_index.md') continue;
    const text = readFileSync(join(root, 'content/patterns', file), 'utf8');
    if (/^draft\s*=\s*true/m.test(text)) continue;
    if (file.endsWith('/_index.md')) { // a level, such as components
      for (const key of ['headline', 'subtitle', 'intro', 'art']) if (!hasText(text, key)) problems.push(`content/patterns/${file} needs ${key}`);
      continue;
    }
    if (!file.includes('/')) problems.push(`content/patterns/${file} belongs in a level, such as content/patterns/components/`);
    const slug = file.slice(0, -3);
    const name = slug.split('/').pop();
    sourcesOf(text).forEach(source => documented.add(source));
    problems.push(...checkPattern(name, text, has).map(problem => `content/patterns/${file} ${problem}`));
    const example = `/patterns/${slug}/example.html`; // check-content only reads index.html files
    if (page(example)) {
      problems.push(...checkPage({ url: example, html: readFileSync(join(out, example), 'utf8') }, page).map(problem => `${example} ${problem}`));
    }
  }
  const undocumented = readdirSync(join(root, COMPONENTS), { withFileTypes: true })
    .filter(entry => entry.isFile() && !entry.name.startsWith('pattern-') && !documented.has(`${COMPONENTS}/${entry.name}`))
    .map(entry => entry.name.replace('.html', ''));
  return { problems, undocumented, counts: stylesheets(root) };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  if (process.argv.includes('--accept')) {
    writeFileSync(BASELINE, `${JSON.stringify(stylesheets('.'), null, 2)}\n`);
    console.log(`Updated ${BASELINE}.`);
  } else {
    const { problems, undocumented, counts } = checkLibrary();
    problems.push(...checkRawColors(counts, JSON.parse(readFileSync(BASELINE, 'utf8'))));
    problems.forEach(line => console.log(line));
    if (undocumented.length) console.log(`No pattern page yet: ${undocumented.join(', ')}.`);
    console.log(problems.length ? `\n${problems.length} to fix.` : 'Pattern checks passed.');
    process.exitCode = problems.length ? 1 : 0;
  }
}
