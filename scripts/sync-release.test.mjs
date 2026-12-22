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
function release(version) {
  const dir = mkdtempSync(path.join(tmpdir(), 'sync-release-'));
  try {
    mkdirSync(path.join(dir, 'data'));
    writeFileSync(path.join(dir, 'package.json'), JSON.stringify({ version }));
    writeFileSync(path.join(dir, 'CHANGELOG.md'), `# Changelog\n\n## [${version}](x) (2027-01-05)\n\n* **home:** a new start ([abc1234](x))\n`);
    writeFileSync(path.join(dir, 'data/versions.toml'), LIST);
    execFileSync(process.execPath, [script, '--date', '2027-01-05'], { cwd: dir });
    return readFileSync(path.join(dir, 'data/versions.toml'), 'utf8');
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
