// The page text the owner approved on 2026-12-30: the longer "about" text, and the
// lists of benefits, conditions and warnings, in all nine languages.
// Each field replaces the database text only while that text is still the one it was
// checked against, so anything saved later from the admin panel is shown as saved.
// Used by /api/fungi and scripts/prerender.mjs.
import structure from './structure.js';
import ar from './ar.js';
import de from './de.js';
import en from './en.js';
import es from './es.js';
import fr from './fr.js';
import he from './he.js';
import it from './it.js';
import pt from './pt.js';
import ru from './ru.js';

const TEXT = { ar, de, en, es, fr, he, it, pt, ru };
// What a condition is based on: "name · mark", the same three marks in every language.
export const MARKS = Object.fromEntries(Object.entries(TEXT).map(([lang, t]) => [lang, t.marks]));
const FIELDS = ['about', 'benefits', 'conditions', 'contraindications', 'doctor_consultation', 'keywords'];
// A short fingerprint of each replaced database text, in the order of FIELDS.
const REPLACES = {
  'he.lions_mane': 'vpwwhy 18flreg 2gfmsj 6c58ir 1cic29x ys7ovu',
  'he.reishi': '1sexl75 1f15x03 5riyl6 1bc1mv1 1oajumg 1bh670a',
  'he.chaga': 'j3aazl 1uvozxv 1y8hsl0 y9fi5d k9uewh xapwoh',
  'he.tremella': '3pwn36 1prtr2y jejh1y lwxoaf 1726gvv 2jhzty',
  'he.cordyceps': '10jdj7f adw501 uti803 1b9oplq 1gttsgi 1xbhadv',
  'he.turkey_tail': '16iv6w4 kfm1e8 1acj1yn lwxoaf gf547l 1e30lfp',
  'en.chaga': '1wl9piz 1trtp67 1s8ltbi 1btukhp 1eo8kup 2g1n3t',
  'en.lions_mane': '1qqiuoq 1hwxqd6 1spiwhf 1cpkuk6 gkahgb t5nn8',
  'en.reishi': '4uijdk 1i7f9r9 2pu3yu k77h94 2pal5n ppae5m',
  'en.cordyceps': '1k5yb60 1drc6qy kojxm4 1dyv6af kdpinv 1km5og3',
  'en.tremella': '1cfp1z5 guwh1z metdnh 1cpkuk6 dayo5z 1y1rvoq',
  'en.turkey_tail': 'vudqxx 114opz5 1fhb5lb 1cpkuk6 pq9svh kkzel2',
  'es.cordyceps': '1kgfm1i tw0303 tv5htj 1ugtuhz 69o2rz 1wqvmwf',
  'es.turkey_tail': 'am447q 1g4o3if 7xd5gb 1dqjtc0 1hrew6w 12wutwb',
  'es.reishi': 'om0irg 19a9pt1 1pwzkuu 18hh3bh 11vvzv0 10osbcg',
  'es.lions_mane': '14k6p7o 9vs9bh 15oa08z 1dqjtc0 7pqf14 1ucodec',
  'es.tremella': '1cmmlud 1g7gim5 12lgxot 1dqjtc0 11vzalz w2krvu',
  'es.chaga': '1qxzhks 1qaor28 daclet eht749 5ef7i9 uagvtm',
  'ru.turkey_tail': '4mmnd0 sdmlcn 1jff1w6 x723r 1xfjjkk 1hzwkd',
  'ru.chaga': '13rmnt7 wrpeuc i1cmt3 17aupp2 qbzqhf 1jb0tlf',
  'ru.tremella': '2mp6n0 pv27dw 10zh2k9 x723r 1ecov7t ovi90w',
  'ru.reishi': '1dycxvv 1r3ektf m8s7rz 1cfks8b 1fbmw7z 1dfxag5',
  'ru.cordyceps': 'dyu9gq 1r2vxf5 tia4ws f3qsip iuj0s9 1njokln',
  'ru.lions_mane': 'f99h93 1rj8ydu 10w6l2h x723r ps384h 1gzyiok'
};
const hash = (value) => {
  let x = 5381;
  for (const c of JSON.stringify(value) ?? '') x = ((x * 33) ^ c.codePointAt(0)) >>> 0;
  return x.toString(36);
};

// Search words for illnesses that are no longer on the page of that mushroom.
const REMOVED_KEYWORDS = {
  reishi: /לחץ דם|blood pressure|presión|давление|כולסטרול|cholesterol|colesterol|холестерин|כבד|מחלות לב|cardiovascular|сердечно|סוכרת|אוטואימוני|autoimmune|autoinmun|аутоиммун|^(ibs|sii|срк)$|פרקינסון|parkinson|паркинсон|אלצהיימר|alzheimer|альцгеймер|וסקוליטיס|vasculitis|васкулит|thyroid|תירואיד|צליאק|celiac|celiaqu|целиаки|gluten|PCOS|נשירת שיער|רעידות|בולמוס|לקטוז|גלי קור|זיקפה|פריחה|עצירות|שלשולים|שיניים|תת משקל/i,
  cordyceps: /תת משקל|underweight|גלי קור|chills|cold flashes|מתן שתן|הזעת יתר|פריחה|שיניים|עצירות|שלשולים|אנדומטריוזיס|endometriosis|эндометриоз/i,
  chaga: /סוכר|blood sugar|^עור$|skin|piel|кож|לחץ דם|פסוריאזיס|psoriasis|псориаз|אקזמה|eczema|eccema|экзема|ORAC|סרטן|cancer|cáncer|^рак$|אונקולוגית|וסקוליטיס|vasculitis|васкулит|שיניים|toothache/i,
  turkey_tail: /אוטואימוני|autoimmune|autoinmun|аутоиммун|סוכרת|וסקוליטיס|vasculitis|васкулит/i
};

export function pageText(lang, slug) {
  const t = TEXT[lang];
  const page = structure[slug];
  return {
    about: t.about[slug].map((p, i) => (i ? `<p><strong>${t.labels[i - 1]}:</strong> ${p}</p>` : `<p>${p}</p>`)).join(''),
    benefits: page.benefits.map((k) => t.benefits[k]),
    conditions: page.conditions.map(([k, mark]) => `${t.conditions[k]} · ${t.marks[mark]}`),
    contraindications: page.contraindications.map((k) => t.contraindications[k]),
    doctor_consultation: page.doctor.map((k) => t.doctor[k])
  };
}

// `lang` is the language to show. `source` holds the database text that was read for
// it: the same language, or English for the languages that have no database rows.
export function applyPages(lang, fungi, source = fungi, sourceLang = lang) {
  if (!TEXT[lang]) return fungi;
  return Object.fromEntries(Object.entries(fungi).map(([slug, m]) => {
    const known = REPLACES[`${sourceLang}.${slug}`]?.split(' ');
    const from = source[slug];
    if (!known || !from?.detailed_data) return [slug, m];
    const same = (field) => hash(field === 'keywords' ? from.keywords : from.detailed_data[field]) === known[FIELDS.indexOf(field)];
    const next = pageText(lang, slug);
    const drop = REMOVED_KEYWORDS[slug];
    return [slug, {
      ...m,
      keywords: drop && Array.isArray(m.keywords) && same('keywords') ? m.keywords.filter((k) => !drop.test(k)) : m.keywords,
      detailed_data: { ...m.detailed_data, ...Object.fromEntries(Object.entries(next).filter(([field]) => same(field))) }
    }];
  }));
}
