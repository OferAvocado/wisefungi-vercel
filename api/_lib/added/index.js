// Maitake and shiitake, added on the owner's request of 2026-12-31. They have no rows
// in the site's database: all their text is in code, in nine languages (this folder and
// ../pages). A row that is saved later from the admin panel is shown instead.
// Used by /api/fungi, /api/ui and scripts/prerender.mjs.
import { isOverlay } from '../i18n/index.js';
import { pageText } from '../pages/index.js';
import { INTERACTIONS } from './interactions.js';
import { DOSAGE, MUSHROOMS, USAGE } from './text.js';

// A changed picture needs a new name: browsers keep /assets files for a week.
const PICTURES = {
  maitake: { card: '/assets/maitake-v3.webp', page: '/assets/maitake_detail_v3.webp' },
  shiitake: { card: '/assets/shiitake-v3.webp', page: '/assets/shiitake_detail_v3.webp' }
};

function build(lang, slug) {
  const m = MUSHROOMS[slug];
  const words = [m.keywords[lang], m.keywords.en, isOverlay(lang) ? [] : m.keywords.he].flat();
  return {
    id: slug,
    name: m.name[lang],
    subtitle: m.subtitle[lang],
    scientific_name: m.scientific_name,
    image: PICTURES[slug].card,
    keywords: [...new Set(words)],
    detailed_data: { ...pageText(lang, slug), usage: USAGE[lang], dosage: DOSAGE[lang], detail_image: PICTURES[slug].page }
  };
}

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
// `own` is the translation of the English text `was`. It replaces what is `shown` in
// each field where the database (`now`) still holds that English text.
const keepTranslated = (shown, own, now, was) => Object.fromEntries(
  Object.entries(shown).map(([k, v]) => [k, k in own && same(now[k], was[k]) ? own[k] : v])
);

// `source` is the database text that `fungi` was made from: the same language, or
// English for the languages that have no rows.
export function addMushrooms(lang, fungi, source = fungi) {
  if (!Object.hasOwn(USAGE, lang)) return fungi;
  const out = { ...fungi };
  for (const slug of Object.keys(MUSHROOMS)) {
    const own = build(lang, slug);
    if (!fungi[slug]) out[slug] = own;
    else if (isOverlay(lang)) {
      const was = build('en', slug);
      out[slug] = {
        ...keepTranslated(fungi[slug], own, source[slug], was),
        detailed_data: keepTranslated(fungi[slug].detailed_data, own.detailed_data, source[slug].detailed_data, was.detailed_data)
      };
    }
  }
  return out;
}

export const addInteractions = (ui) => ({
  ...Object.fromEntries(Object.entries(INTERACTIONS).map(([slug, data]) => [`int_${slug}`, JSON.stringify(data)])),
  ...ui
});
