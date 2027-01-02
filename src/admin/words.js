export const FIELD_NAMES = {
  name: 'שם', scientific_name: 'שם מדעי', subtitle: 'שורות הכרטיס', about: 'אודות', benefits: 'יתרונות', conditions: 'מצבים', usage: 'אופן השימוש',
  dosage: 'מינון', doctor_consultation: 'התייעצות עם רופא', contraindications: 'התוויות נגד', keywords: 'מילות חיפוש',
  hero_title: 'כותרת ראשית', hero_subtitle: 'כותרת משנה', search_placeholder: 'שורת החיפוש', interactions: 'אינטראקציות'
};
export const LANG_NAMES = { he: 'עברית', en: 'אנגלית', es: 'ספרדית', ru: 'רוסית' };

// "ריישי: אודות, יתרונות" for each place that was changed.
export function describe({ ui, mushrooms, interactions }, names) {
  const places = {};
  const add = (place, field) => { (places[place] ||= []).push(FIELD_NAMES[field] || field); };
  ui.forEach((k) => add('דף הבית', k));
  Object.entries(mushrooms).forEach(([slug, fields]) => fields.forEach((f) => add(names[slug] || slug, f)));
  interactions.forEach((slug) => add(names[slug] || slug, 'interactions'));
  return Object.entries(places).map(([place, fields]) => `${place}: ${fields.join(', ')}`);
}
