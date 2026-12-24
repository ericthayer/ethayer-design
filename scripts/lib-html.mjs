// Small helpers for reading the built site. Hugo's minifier drops optional
// quotes, so attributes come as a="b", a='b' or a=b.
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

/** @returns {{ path: string, url: string, html: string }[]} every built page, by address */
export function readPages(root) {
  return readdirSync(root, { recursive: true })
    .filter(file => /(^|[\\/])index\.html$|^404\.html$/.test(file))
    .map(file => {
      const path = join(root, file);
      const url = '/' + relative(root, path).replaceAll('\\', '/').replace(/index\.html$/, '');
      return { path, url, html: readFileSync(path, 'utf8') };
    })
    .filter(page => /<html/i.test(page.html));
}

const decode = text => text.replace(/&(amp|quot|#34|#39|#43|lt|gt);/g,
  (_, name) => ({ amp: '&', quot: '"', '#34': '"', '#39': "'", '#43': '+', lt: '<', gt: '>' })[name]);

/** Attributes of every `<name …>` tag, outside comments, scripts and styles. */
export function tags(html, name) {
  const text = html.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style)\b([^>]*)>[\s\S]*?<\/\1>/gi, '<$1$2></$1>');
  return [...text.matchAll(new RegExp(`<${name}\\b((?:"[^"]*"|'[^']*'|[^>"'])*)>`, 'gi'))].map(([, inner]) => {
    const found = {};
    for (const [, key, a, b, c] of inner.matchAll(/([^\s=>"']+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)) {
      found[key.toLowerCase()] = decode(a ?? b ?? c ?? '');
    }
    return found;
  });
}
