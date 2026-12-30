import { applyFixes } from './interaction_fixes.js';

// The database holds a few machine-translated names that nobody searches for
// ("Rooster's Tail" instead of "Turkey Tail"). Only these exact values are
// replaced, so any name saved from the admin panel is left as it is.
const names = {
  en: { "Rooster's Tail": 'Turkey Tail', Tremela: 'Tremella', "The Lion's Mane": "Lion's Mane" },
  es: { 'cola de gallo': 'Cola de Pavo', Tremela: 'Tremella', 'la melena del león': 'Melena de León', cordyceps: 'Cordyceps' },
  ru: { 'Петушиный хвост': 'Траметес разноцветный', 'Тремела': 'Тремелла', 'львиная грива': 'Ежовик гребенчатый' }
};

// "חיסון" (immunity) was translated as "vaccination".
const words = {
  en: [['Vaccination', 'Immunity'], ['Controll', 'Nerves']],
  es: [['Vacunación', 'Inmunidad'], ['Inmunización', 'Inmunidad']],
  ru: [['Вакцинация', 'Иммунитет'], ['Иммунизация', 'Иммунитет']]
};
const conditions = {
  he: { 'י\uFFFD\uFFFDר לחץ דם': 'יתר לחץ דם' }, // broken character in the database
  en: { 'Weak vaccine': 'Weak immunity' },
  es: { 'vacuna débil': 'Inmunidad débil' },
  ru: { 'Слабая вакцина': 'Слабый иммунитет' }
};
const about = {
  en: ["The cock's tail (", 'Turkey Tail ('],
  es: ['La cola de gallo (', 'La Cola de Pavo ('],
  ru: ['Петушиный хвост (', 'Траметес разноцветный (']
};

export const correctName = (lang, name) => names[lang]?.[name] || name;
export const correctSubtitle = (lang, text) =>
  text ? (words[lang] || []).reduce((s, [bad, good]) => s.replace(bad, good), text) : text;
export const correctConditions = (lang, list) =>
  Array.isArray(list) ? list.map((c) => conditions[lang]?.[c] || c) : list;
export const correctAbout = (lang, text) =>
  text && about[lang] ? text.replace(about[lang][0], about[lang][1]) : text;

// The owner confirmed (2026-12-27) that every language uses the Hebrew dosage.
// Only the old translated texts are replaced; a new text from the admin panel stays.
const oldDosages = new Set([
  'In capsules: 500–1000 mg per day.In extract: 1–2 ml per day.*The dosage is general and must be customized according to how the body reacts to the fungus.',
  'In capsules: 500–1000 mg per day.\nIn extract: 1-2 ml per day.\n*The dosage is general and must be customized according to how the body reacts to the fungus.',
  'En cápsulas: 500-1000 mg por día.En extracto: 1-2 ml por día.*La dosis es general y debe personalizarse según cómo reacciona el cuerpo al hongo.',
  'En cápsulas: 500–1000 mg por día.\nEn extracto: 1-2 ml al día.\n*La dosis es general y debe personalizarse según cómo reacciona el organismo ante el hongo.',
  'В капсулах: 500–1000 мг в день.В экстракте: 1–2 мл в день.*Дозировка является общей и должна подбираться в зависимости от реакции организма на грибок.',
  'В капсулах: 500–1000 мг в сутки.\nВ экстракте: 1-2 мл в день.\n*Дозировка является общей и должна подбираться в зависимости от реакции организма на грибок.'
]);
export const correctDosage = (text) =>
  oldDosages.has(text) ? text.replace(/500[–-]1000/, '500–1500').replace(/1[–-]2/, '1–3') : text;

// PSK and PSP are turkey tail compounds; the chaga benefit that names them is a mix-up.
export const correctBenefits = (slug, list) =>
  slug === 'chaga' && Array.isArray(list) ? list.filter((b) => !/PSK\/PSP/.test(b)) : list;

// The owner confirmed (2026-12-27) that Lion's Mane with antidepressants (SSRI, TCA,
// SNRI, MAOI) is a dangerous combination with limited research, not a helpful one.
const SSRI_NAME = 'SSRI Antidepressants (e.g., Cipralex / Prozac)';
const ANTIDEPRESSANTS = { he: 'SSRI / TCA / SNRI / MAOI', en: 'SSRI / TCA / SNRI / MAOI', es: 'ISRS / ATC / IRSN / IMAO', ru: 'СИОЗС / ТЦА / СИОЗСН / ИМАО' };
const SSRI_WHY = {
  he: 'שילוב מסוכן. המחקר על השילוב מוגבל, ולכן אין לשלב רעמת האריה עם תרופות אלו. אין להפסיק תרופה בלי הרופא המטפל.',
  en: "Dangerous combination. Research on it is limited, so do not combine Lion's Mane with these drugs. Do not stop a medication without your doctor.",
  es: 'Combinación peligrosa. La investigación es limitada, por lo que no se debe combinar la Melena de León con estos fármacos. No dejes ningún medicamento sin tu médico.',
  ru: 'Опасное сочетание. Исследований мало, поэтому не сочетайте ежовик гребенчатый с этими препаратами. Не прекращайте приём лекарств без врача.'
};
export const correctInteractions = (slug, data) => applyFixes(slug, correctAntidepressants(slug, data));
function correctAntidepressants(slug, data) {
  const ssri = slug === 'lions_mane' && data?.potential_synergy?.find?.((i) => i.name?.en === SSRI_NAME);
  if (!ssri) return data;
  return {
    ...data,
    do_not_combine: [...(data.do_not_combine || []), { ...ssri, name: ANTIDEPRESSANTS, why: SSRI_WHY, evidence: 'limited' }],
    potential_synergy: data.potential_synergy.filter((i) => i !== ssri),
    insufficient: (data.insufficient || []).map((i) => (/^SSRIs \/ SNRIs \/ TCAs \/ MAOIs \/ /.test(i.name?.en)
      ? { ...i, name: Object.fromEntries(Object.entries(i.name).map(([l, n]) => [l, n.split(' / ').slice(4).join(' / ')])) }
      : i))
  };
}
// The interactions are stored as JSON text under "int_<slug>".
export function correctUi(dict) {
  return Object.fromEntries(Object.entries(dict || {}).map(([key, value]) => {
    if (!key.startsWith('int_') || typeof value !== 'string') return [key, value];
    try { return [key, JSON.stringify(correctInteractions(key.slice(4), JSON.parse(value)))]; } catch { return [key, value]; }
  }));
}
