// The link to someone's victory page. The page is made from the link itself:
// everything after # stays in the browser, so no server ever sees the name.
import { GOAL } from './flight.js';

export const VICTORY_PAGE = '/drift-patrol/';
export const NAME_LENGTH = 24;

export const cleanName = name => String(name ?? '').normalize('NFC')
  .replace(/[^\p{L}\p{M}\p{N} .'’-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, NAME_LENGTH).trim();

export const victoryLink = (name, score, date = new Date()) => `${VICTORY_PAGE}#${new URLSearchParams({
  name: cleanName(name), score, date: [date.getFullYear(), date.getMonth() + 1, date.getDate()].map(n => String(n).padStart(2, '0')).join('-'),
})}`;

/** { name, score, date } from a link's hash, or null when it isn't a real win. */
export function readVictory(hash) {
  const link = new URLSearchParams(hash.replace(/^#/, ''));
  const name = cleanName(link.get('name')), score = Number(link.get('score'));
  if (!name || !Number.isInteger(score) || score < GOAL || score > GOAL * 2) return null;
  const [, y, m, d] = /^(\d{4})-(\d\d)-(\d\d)$/.exec(link.get('date')) ?? [];
  const date = y ? new Date(y, m - 1, d) : null;
  return { name, score, date: date && date.getMonth() === m - 1 ? date : null };
}
