// Languages that have no rows in the database. Their text is the English text of
// the database, translated sentence by sentence with the dictionaries next to this
// file. A sentence that was edited in the admin panel is not in the dictionary, so
// it is shown in English until its translation is added.
// Used by /api/fungi, /api/ui and scripts/prerender.mjs.
import ar from './ar.js';
import de from './de.js';
import fr from './fr.js';
import it from './it.js';
import pt from './pt.js';

const DICTIONARIES = { ar, fr, de, pt, it };
export const isOverlay = (lang) => Object.hasOwn(DICTIONARIES, lang);

const hebrew = /[\u0590-\u05FF]/;
const clean = (html) => String(html ?? '')
  .replace(/<br\s*\/?>|<\/(p|div|li)>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\u200b/g, '')
  .replace(/([.!?])(?=[*A-Z])/g, '$1\n').split('\n').map((x) => x.trim()).filter(Boolean);

export function translateFungi(lang, fungi) {
  const dict = DICTIONARIES[lang];
  const one = (s) => (typeof s === 'string' ? dict[s.trim()] ?? s : s);
  // The whole paragraph first, then each line, then each sentence.
  const text = (s) => {
    if (!s) return s;
    const lines = clean(s);
    return dict[lines.join('\n')] ?? lines.map((line) => dict[line] ?? line.split(/(?<=[.!?]) (?=[*A-Z])/).map(one).join(' ')).join('\n');
  };
  const list = (v) => (Array.isArray(v) ? v.map(one) : typeof v === 'string' ? text(v) : v);
  return Object.fromEntries(Object.entries(fungi).map(([slug, m]) => {
    const d = m.detailed_data;
    const keywords = Array.isArray(m.keywords) ? m.keywords.filter((k) => !hebrew.test(k)) : m.keywords;
    return [slug, {
      ...m,
      name: one(m.name),
      subtitle: text(m.subtitle)?.replace(/\n/g, '<br>'),
      keywords,
      detailed_data: {
        ...d, about: text(d.about), usage: text(d.usage), dosage: text(d.dosage), benefits: list(d.benefits),
        conditions: list(d.conditions), contraindications: list(d.contraindications), doctor_consultation: list(d.doctor_consultation)
      }
    }];
  }));
}

// `data` is one mushroom's interactions: { do_not_combine: [{ name, why, mechanism }], ... }
export function translateInteractions(lang, data) {
  const dict = DICTIONARIES[lang];
  const add = (v) => (v && typeof v === 'object' && dict[v.en] ? { ...v, [lang]: dict[v.en] } : v);
  return Object.fromEntries(Object.entries(data).map(([category, items]) => [
    category, Array.isArray(items) ? items.map((i) => ({ ...i, name: add(i.name), why: add(i.why) })) : items
  ]));
}

export function translateUi(lang, ui) {
  return Object.fromEntries(Object.entries(ui).map(([key, value]) => {
    if (!key.startsWith('int_') || typeof value !== 'string') return [key, value];
    try { return [key, JSON.stringify(translateInteractions(lang, JSON.parse(value)))]; } catch { return [key, value]; }
  }));
}
