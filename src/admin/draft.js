// Text changes that were not saved yet. Only what differs from the site is kept here:
// { ui: { hero_title }, mushrooms: { reishi: { about } }, interactions: { reishi: {...} } }
export const EMPTY_DRAFT = { ui: {}, mushrooms: {}, interactions: {} };
const TOP_FIELDS = ['name', 'subtitle', 'scientific_name', 'keywords'];
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

const without = (obj, key) => Object.fromEntries(Object.entries(obj).filter(([k]) => k !== key));
const put = (obj, key, value, saved) => (same(value, saved) ? without(obj, key) : { ...obj, [key]: value });

export const savedField = (m, field) => (TOP_FIELDS.includes(field) ? m?.[field] : m?.detailed_data?.[field]);
export const setUi = (draft, key, value, saved) => ({ ...draft, ui: put(draft.ui, key, value, saved) });
export const setInteractions = (draft, slug, value, saved) => ({ ...draft, interactions: put(draft.interactions, slug, value, saved) });
export function setField(draft, slug, field, value, saved) {
  const fields = put(draft.mushrooms[slug] || {}, field, value, saved);
  return { ...draft, mushrooms: Object.keys(fields).length ? { ...draft.mushrooms, [slug]: fields } : without(draft.mushrooms, slug) };
}

export const countChanges = (d) =>
  Object.keys(d.ui).length + Object.keys(d.interactions).length + Object.values(d.mushrooms).reduce((n, f) => n + Object.keys(f).length, 0);

// The site as it will look after saving.
export function withDraft(mushrooms, draft) {
  if (!mushrooms || !Object.keys(draft.mushrooms).length) return mushrooms;
  const out = { ...mushrooms };
  for (const [slug, fields] of Object.entries(draft.mushrooms)) {
    const m = { ...out[slug], detailed_data: { ...out[slug]?.detailed_data } };
    for (const [field, value] of Object.entries(fields)) (TOP_FIELDS.includes(field) ? m : m.detailed_data)[field] = value;
    out[slug] = m;
  }
  return out;
}
export const withDraftUi = (ui, draft) => ({
  ...ui, ...draft.ui, ...Object.fromEntries(Object.entries(draft.interactions).map(([slug, data]) => [`int_${slug}`, JSON.stringify(data)]))
});

// Lines that were added and left empty are not saved.
export function toSave(draft) {
  const filled = (words) => Object.values(words || {}).some((w) => String(w).trim());
  return {
    ui: draft.ui,
    mushrooms: Object.fromEntries(Object.entries(draft.mushrooms).map(([slug, fields]) => [
      slug, Object.fromEntries(Object.entries(fields).map(([f, v]) => [f, Array.isArray(v) ? v.map((x) => x.trim()).filter((x) => x && !x.startsWith('· ')) : v]))
    ])),
    interactions: Object.fromEntries(Object.entries(draft.interactions).map(([slug, data]) => [
      slug, Object.fromEntries(Object.entries(data).map(([c, items]) => [c, Array.isArray(items) ? items.filter((i) => filled(i.name)) : items]))
    ]))
  };
}
export const missingName = (draft) => Object.values(draft.mushrooms).some((f) => ['name', 'scientific_name'].some((k) => k in f && !f[k].trim()));
