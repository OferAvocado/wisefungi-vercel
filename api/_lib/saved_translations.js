// Arabic, French, German, Portuguese and Italian have no rows in the database. When text
// that was edited in the admin panel is translated to them, the translation is kept in
// ui_translations as `tr_{lang}_{slug}`: { field: { en, text } }. It is shown only while
// the English text is still the one it goes with.
// Used by /api/fungi, /api/admin and scripts/prerender.mjs.
const TOP_FIELDS = ['name', 'subtitle', 'keywords'];
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

export const fieldOf = (m, field) => (TOP_FIELDS.includes(field) ? m?.[field] : m?.detailed_data?.[field]);

// `english` and `fungi` are the finished pages in English and in `lang`.
export function applySavedTranslations(lang, fungi, english, ui) {
  return Object.fromEntries(Object.entries(fungi).map(([slug, m]) => {
    let saved;
    try { saved = JSON.parse(ui[`tr_${lang}_${slug}`]); } catch { return [slug, m]; }
    const out = { ...m, detailed_data: { ...m.detailed_data } };
    for (const [field, { en, text }] of Object.entries(saved)) {
      if (!same(fieldOf(english[slug], field), en)) continue;
      if (TOP_FIELDS.includes(field)) out[field] = text;
      else out.detailed_data[field] = text;
    }
    return [slug, out];
  }));
}
