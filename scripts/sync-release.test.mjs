import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const script = path.resolve('scripts/sync-release.mjs');
const LIST = `# Header
[[release]]
  version = "6.3.0"
  date = "2026-12-20"
  summary = "All of version six."

[[release]]
  version = "5.5.0"
  date = "2024-04-09"
  summary = "Version five."
`;

/** Runs the script in a scratch project and returns the new list. */
function release(version, files = {}, notes = '* **home:** a new start ([abc1234](x))\n') {
  const dir = mkdtempSync(path.join(tmpdir(), 'sync-release-'));
  try {
    mkdirSync(path.join(dir, 'data'));
    writeFileSync(path.join(dir, 'package.json'), JSON.stringify({ version }));
    writeFileSync(path.join(dir, 'CHANGELOG.md'), `# Changelog\n\n## [${version}](x) (2027-01-05)\n\n${notes}`);
    writeFileSync(path.join(dir, 'data/versions.toml'), LIST);
    for (const [name, text] of Object.entries(files)) writeFileSync(path.join(dir, name), text);
    execFileSync(process.execPath, [script, '--date', '2027-01-05'], { cwd: dir });
    const out = { list: readFileSync(path.join(dir, 'data/versions.toml'), 'utf8') };
    for (const name of Object.keys(files)) out[name] = readFileSync(path.join(dir, name), 'utf8');
    return Object.keys(files).length ? out : out.list;
  } finally { rmSync(dir, { recursive: true, force: true }); }
}

test('a minor release updates its major version in place', () => {
  assert.equal(release('6.4.0'), LIST.replace('6.3.0', '6.4.0').replace('2026-12-20', '2027-01-05'));
});

test('a new major version is added on top', () => {
  const list = release('7.0.0');
  assert.deepEqual(list.match(/version = "[^"]+"/g), ['version = "7.0.0"', 'version = "6.3.0"', 'version = "5.5.0"']);
  assert.match(list, /summary = "A new start\."/);
});

test('the footer version in config.toml follows the release', () => {
  const config = '[params]\n  author = "Eric"\n  versionTag = "6.3.0" # set on release\n';
  const out = release('6.4.0', { 'config.toml': config });
  assert.equal(out['config.toml'], config.replace('6.3.0', '6.4.0'));
});

test('a breaking change listed twice is summarized once', () => {
  const notes = '### ⚠ BREAKING CHANGES\n\n* a full redesign ([abc1234](x))\n\n### Features\n\n* a full redesign ([abc1234](x))\n';
  assert.match(release('7.0.0', {}, notes), /summary = "A full redesign\."\n/);
});
