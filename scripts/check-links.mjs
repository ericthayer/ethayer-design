#!/usr/bin/env node
// Looks for dead links to other sites in the built pages. Run weekly by
// .github/workflows/links.yml, which opens an issue from what this prints.
//
// Only a clear "gone" counts: 404, 410, or a domain that no longer exists.
// LinkedIn, CodePen and others turn scripts away (403, 999); those are left
// out, because the link itself is usually fine.
import { pathToFileURL } from 'node:url';
import { readPages, tags } from './lib-html.mjs';

const AT_ONCE = 8;
const TIMEOUT = 20_000;

/** @returns {Map<string, string[]>} address → the pages that link to it */
export function outboundLinks(pages) {
  const found = new Map();
  for (const { url, html } of pages) {
    for (const { href } of tags(html, 'a')) {
      if (!href || !/^(https?:)?\/\//.test(href)) continue;
      const link = new URL(href, 'https://ethayer.design');
      link.hash = '';
      if (link.hostname === 'ethayer.design') continue;
      found.set(link.href, [...new Set([...(found.get(link.href) ?? []), url])]);
    }
  }
  return found;
}

/** Why a link is dead, or null when it works or can't be judged. */
export async function deadReason(url, get = fetch) {
  try {
    const { status } = await get(url, {
      redirect: 'follow', signal: AbortSignal.timeout(TIMEOUT),
      headers: { 'user-agent': 'Mozilla/5.0 (compatible; link-check)' },
    });
    return status === 404 || status === 410 ? String(status) : null;
  } catch (error) {
    return error?.cause?.code === 'ENOTFOUND' ? 'domain not found' : null;
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const queue = [...outboundLinks(readPages('public'))];
  const dead = [];
  await Promise.all(Array.from({ length: AT_ONCE }, async () => {
    for (let next; (next = queue.shift());) {
      const reason = await deadReason(next[0]);
      if (reason) dead.push(`- ${next[0]} (${reason}), linked from ${next[1].join(', ')}`);
    }
  }));
  dead.sort().forEach(line => console.log(line));
  process.exitCode = dead.length ? 1 : 0;
}
