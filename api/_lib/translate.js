// Machine translation for text that is saved from the admin panel.
import { knownKeyword, mushroomNames } from './keywords.js';
import { MARKS } from './pages/index.js';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function translateString(text, from, to) {
  if (!/\p{L}/u.test(text)) return text;
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${from}&tl=${to}&dt=t&q=${encodeURIComponent(text.trim())}`;
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(10000) });
      if (!res.ok) throw new Error(`translation: HTTP ${res.status}`);
      const words = (await res.json())[0].map((x) => x[0]).join('');
      return text.match(/^\s*/)[0] + words + text.match(/\s*$/)[0];
    } catch (err) {
      if (attempt === 3) throw err;
      await sleep(700 * attempt);
    }
  }
}

// Tags stay as they are. Only the words between them are translated.
const translateHtml = async (html, from, to) =>
  (await Promise.all(html.split(/(<[^>]+>)/).map((part) => (part.startsWith('<') ? part : translateString(part, from, to))))).join('');

// Conditions are "name · mark", and the marks are the same three in every language.
async function translateItem(item, from, to) {
  const [name, mark] = item.split(' · ');
  const key = mark && Object.keys(MARKS[from]).find((k) => MARKS[from][k] === mark);
  return key ? `${await translateString(name, from, to)} · ${MARKS[to][key]}` : translateString(item, from, to);
}

const blocks = (html) => String(html ?? '').split(/(?<=<\/p>|<\/div>|<br\s*\/?>|\n)/i).filter(Boolean);

// Translates `value` (text, or a list). What already stood in the source before the edit
// keeps the translation the site has for it, so that only new words are machine translated.
export async function translateValue(value, from, to, before, translatedBefore) {
  const isList = Array.isArray(value);
  const parts = isList ? value : blocks(value);
  const old = isList ? before : blocks(before);
  const known = isList ? translatedBefore : blocks(translatedBefore);
  const aligned = Array.isArray(old) && Array.isArray(known) && old.length === known.length;
  const out = await Promise.all(parts.map((part) => {
    const at = aligned ? old.indexOf(part) : -1;
    if (at >= 0) return known[at];
    return isList ? translateItem(part, from, to) : translateHtml(part, from, to);
  }));
  return isList ? out : out.join('');
}

export const translateText = translateHtml;

// A mushroom's name. A name the site knows becomes the name that mushroom has in the other
// language, because a word for word translation is often wrong ("Lion's Mane").
export async function translateName(value, from, to, slug) {
  const name = value.trim();
  const known = mushroomNames(slug, from);
  const own = mushroomNames(slug, to)[0];
  if (!own) return translateString(name, from, to);
  if (known.some((n) => n.toLowerCase() === name.toLowerCase())) return own;
  const out = await translateString(name.replace(known[0], own), from, to);
  return out.charAt(0).toUpperCase() + out.slice(1);
}

// Search words. The table of keywords.js comes first and Google only for the words it does
// not have. Only what was added or removed changes in the other language's list.
export async function translateKeywords(value, from, to, before = [], translatedBefore = []) {
  const one = async (word) => {
    const known = knownKeyword(word, from, to);
    if (known) return known;
    // Hebrew lists also hold English words.
    const source = from === 'he' && !/[\u0590-\u05FF]/.test(word) ? 'en' : from;
    return [source === to ? word : await translateString(word, source, to)];
  };
  const all = async (words) => (await Promise.all(words.map(one))).flat();
  const key = (w) => w.toLowerCase();
  const added = await all(value.filter((w) => !before.includes(w)));
  const removed = (await all(before.filter((w) => !value.includes(w)))).map(key);
  const stays = value.flatMap((w) => knownKeyword(w, from, to) ?? []).concat(added).map(key);
  const kept = translatedBefore.filter((w) => !removed.includes(key(w)) || stays.includes(key(w)));
  const has = new Set(kept.map(key));
  return [...kept, ...added.filter((w) => !has.has(key(w)) && has.add(key(w)))];
}
