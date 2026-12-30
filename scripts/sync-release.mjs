#!/usr/bin/env node
// Records a release on the site. semantic-release runs it after bumping
// package.json and writing CHANGELOG.md (see .releaserc.json), then commits
// the result to main with the release:
// - config.toml params.versionTag, the version in the footer
// - data/versions.toml, the /versions/ page. It lists one entry per major
//   version, so a minor or patch release updates its major's entry and only a
//   new major adds one.
//
// Usage: node scripts/sync-release.mjs [--date YYYY-MM-DD]
// Idempotent. An existing entry keeps its summary, which is edited by hand.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const VERSIONS = 'data/versions.toml';
const CONFIG = 'config.toml';
const MAX_ITEMS = 3;

const version = JSON.parse(readFileSync('package.json', 'utf8')).version;
const dateArg = process.argv.indexOf('--date');
const date = dateArg > -1 ? process.argv[dateArg + 1] : new Date().toISOString().slice(0, 10);
if (!/^\d+\.\d+\.\d+$/.test(version)) throw new Error(`Bad version in package.json: ${version}`);
if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`Bad date: ${date}`);

/** Release notes for `version` from CHANGELOG.md, as plain one-line items. */
function changelogItems(v) {
  let text;
  try { text = readFileSync('CHANGELOG.md', 'utf8'); } catch { return []; }
  const lines = text.split('\n');
  const start = lines.findIndex((l) => /^##\s/.test(l) && l.includes(v));
  if (start < 0) return [];
  const items = [];
  for (const line of lines.slice(start + 1)) {
    if (/^##\s/.test(line)) break;
    const m = line.match(/^\s*[*-]\s+(.*)$/);
    if (!m) continue;
    const item = m[1]
      .replace(/\s*\(\[[0-9a-f]{7,}\]\([^)]*\)\)/g, '') // commit links
      .replace(/\s*\(\[#\d+\]\([^)]*\)\)/g, '') // PR links
      .replace(/\*\*([^*]+):\*\*\s*/g, '') // **scope:** prefix
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1') // remaining links
      .trim();
    if (item && !items.includes(item)) items.push(item); // breaking changes are listed twice
  }
  return items;
}

function sentence(s) {
  const t = s.charAt(0).toUpperCase() + s.slice(1);
  return /[.!?]$/.test(t) ? t : `${t}.`;
}

function tomlString(s) {
  return JSON.stringify(s); // JSON string escapes are valid TOML basic strings
}

const items = changelogItems(version);
const summary = items.length
  ? items.slice(0, MAX_ITEMS).map(sentence).join(' ')
  : 'Maintenance release.';

const toml = readFileSync(VERSIONS, 'utf8');
const firstEntry = toml.indexOf('[[release]]');
if (firstEntry < 0) throw new Error(`${VERSIONS} has no [[release]] entries`);
const header = toml.slice(0, firstEntry);
const entries = toml.slice(firstEntry).split(/(?=^\[\[release\]\]\s*$)/m);
const major = version.split('.')[0];
const versionLine = new RegExp(`^(\\s*version\\s*=\\s*)"${major}\\.\\d+\\.\\d+"`, 'm');
const existing = entries.findIndex((e) => versionLine.test(e));

if (existing > -1) {
  entries[existing] = entries[existing]
    .replace(versionLine, `$1"${version}"`)
    .replace(/^(\s*date\s*=\s*)"[^"]*"/m, `$1"${date}"`);
  console.log(`v${major} is now v${version} (${date}).`);
} else {
  entries.unshift(
    `[[release]]\n  version = "${version}"\n  date = "${date}"\n  summary = ${tomlString(summary)}\n\n`
  );
  console.log(`Added v${version} (${date}): ${summary}`);
}

writeFileSync(VERSIONS, header + entries.join(''));

if (existsSync(CONFIG)) {
  const config = readFileSync(CONFIG, 'utf8');
  const tag = /^(\s*versionTag\s*=\s*)"[^"]*"/m;
  if (!tag.test(config)) throw new Error(`${CONFIG} has no params.versionTag`);
  writeFileSync(CONFIG, config.replace(tag, `$1"${version}"`));
  console.log(`Footer version set to v${version}.`);
}
