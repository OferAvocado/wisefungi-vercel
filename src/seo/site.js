// Names, URLs, page titles and structured data.
// Shared by the React app and by scripts/prerender.mjs, so that the HTML a
// crawler downloads and the page the app renders always say the same thing.
import { EXTRA } from './translations.js';
import { HOME_DESC, SUMMARY } from './about-site.js';

export const BASE_URL = 'https://wise-fungi.com';
// Languages kept in the database, and languages translated in code (api/_lib/i18n).
export const DB_LANGS = ['he', 'en', 'es', 'ru'];
export const EXTRA_LANGS = Object.keys(EXTRA);
export const LANGS = [...DB_LANGS, ...EXTRA_LANGS];
export const isRtl = (lang) => lang === 'he' || lang === 'ar';
// The site's root address reads this cookie (middleware.js), so a language that the
// visitor picked wins over the one of the country they are in.
export const rememberLang = (lang) => { document.cookie = `wf_lang=${lang};path=/;max-age=31536000;samesite=lax`; };
const extra = (field) => Object.fromEntries(EXTRA_LANGS.map((l) => [l, EXTRA[l][field]]));
export const MUSHROOM_IDS = ['reishi', 'lions_mane', 'cordyceps', 'chaga', 'turkey_tail', 'tremella', 'maitake', 'shiitake'];
export const LANG_LABELS = { he: 'עברית', en: 'English', es: 'Español', ru: 'Русский', ...extra('label') };
const LOCALES = { he: 'he_IL', en: 'en_US', es: 'es_ES', ru: 'ru_RU', ...extra('locale') };

export const NAMES = {
  he: { reishi: 'ריישי', lions_mane: 'רעמת האריה', cordyceps: 'קורדיספס', chaga: "צ'אגה", turkey_tail: 'זנב התרנגול', tremella: 'טרמלה', maitake: 'מאיטקה', shiitake: 'שיטאקי' },
  en: { reishi: 'Reishi', lions_mane: "Lion's Mane", cordyceps: 'Cordyceps', chaga: 'Chaga', turkey_tail: 'Turkey Tail', tremella: 'Tremella', maitake: 'Maitake', shiitake: 'Shiitake' },
  es: { reishi: 'Reishi', lions_mane: 'Melena de León', cordyceps: 'Cordyceps', chaga: 'Chaga', turkey_tail: 'Cola de Pavo', tremella: 'Tremella', maitake: 'Maitake', shiitake: 'Shiitake' },
  ru: { reishi: 'Рейши', lions_mane: 'Ежовик гребенчатый', cordyceps: 'Кордицепс', chaga: 'Чага', turkey_tail: 'Траметес разноцветный', tremella: 'Тремелла', maitake: 'Майтаке', shiitake: 'Шиитаке' },
  ...extra('names')
};

// Other names people search for. They go into structured data (alternateName).
export const ALIASES = {
  reishi: ['Ganoderma lucidum', 'Reishi', 'Lingzhi', 'גנודרמה', 'ריישי'],
  lions_mane: ['Hericium erinaceus', "Lion's Mane", 'Yamabushitake', 'הריסיום', 'רעמת האריה', 'Львиная грива', 'Crinière de lion', 'Löwenmähne', 'Igelstachelbart', 'Juba de Leão', 'Criniera di leone', 'عرف الأسد'],
  cordyceps: ['Cordyceps militaris', 'Cordyceps', 'קורדיספס'],
  chaga: ['Inonotus obliquus', 'Chaga', "צ'אגה"],
  turkey_tail: ['Trametes versicolor', 'Coriolus versicolor', 'Turkey Tail', 'Yun Zhi', 'זנב התרנגול', 'טרמטס', 'Schmetterlingstramete', 'ذيل الديك الرومي'],
  tremella: ['Tremella fuciformis', 'Snow mushroom', 'Silver ear', 'טרמלה', 'פטריית השלג'],
  maitake: ['Grifola frondosa', 'Maitake', 'Hen of the woods', 'Hui Shu Hua', 'מאיטקה', 'תרנגולת היער', 'Гриб-баран', 'Klapperschwamm', 'Poule des bois', 'Grifone', 'المايتاكي'],
  shiitake: ['Lentinula edodes', 'Shiitake', 'Xianggu', 'שיטאקי', 'שיטקה', 'Шиитаке', 'Shiitaké', 'Lentin du chêne', 'الشيتاكي']
};

const T = {
  he: {
    homeTitle: "פטריות מרפא: המדריך לריישי, רעמת האריה, קורדיספס וצ'אגה",
    infoTitle: (n, l) => `${n} (${l}): יתרונות, מינון והתוויות נגד`,
    infoDesc: (n, l) => `כל המידע על פטריית ${n} (${l}): למה היא משמשת, מינון בקפסולות ובתמצית, מתי לוקחים, מי לא צריך לקחת ומתי להתייעץ עם רופא.`,
    intTitle: (n) => `${n}: אינטראקציות עם תרופות ותוספים`,
    intDesc: (n) => `עם אילו תרופות ותוספים אסור או מסוכן לשלב ${n}: מדללי דם, תרופות לסוכרת, מדכאי חיסון ועוד, עם הסבר לכל שילוב.`,
    home: 'דף הבית', interactions: 'אינטראקציות', guides: 'מדריכים'
  },
  en: {
    homeTitle: "Medicinal Mushrooms Guide: Reishi, Lion's Mane, Cordyceps, Chaga",
    infoTitle: (n, l) => `${n} (${l}): Benefits, Dosage, Side Effects`,
    infoDesc: (n, l) => `${n} (${l}) explained: what it is used for, capsule and extract dosage, when to take it, who should avoid it and when to ask a doctor.`,
    intTitle: (n) => `${n} Interactions with Drugs and Supplements`,
    intDesc: (n) => `Which medications and supplements not to combine with ${n}: blood thinners, diabetes drugs, immunosuppressants and more, with the reason for each.`,
    home: 'Home', interactions: 'Interactions', guides: 'Guides'
  },
  es: {
    homeTitle: 'Hongos medicinales: guía de Reishi, Melena de León y Cordyceps',
    infoTitle: (n, l) => `${n} (${l}): beneficios, dosis y contraindicaciones`,
    infoDesc: (n, l) => `Todo sobre ${n} (${l}): para qué se usa, dosis en cápsulas y extracto, cuándo tomarlo, quién debe evitarlo y cuándo consultar al médico.`,
    intTitle: (n) => `${n}: interacciones con medicamentos y suplementos`,
    intDesc: (n) => `Con qué medicamentos y suplementos no conviene combinar ${n}: anticoagulantes, fármacos para la diabetes, inmunosupresores y más, con el motivo de cada caso.`,
    home: 'Inicio', interactions: 'Interacciones', guides: 'Guías'
  },
  ru: {
    homeTitle: 'Лечебные грибы: рейши, ежовик, кордицепс, чага — справочник',
    infoTitle: (n, l) => `${n} (${l}): польза, дозировка, противопоказания`,
    infoDesc: (n, l) => `${n} (${l}): для чего применяют, дозировка в капсулах и экстракте, когда принимать, кому нельзя и когда нужна консультация врача.`,
    intTitle: (n) => `${n}: взаимодействие с лекарствами и добавками`,
    intDesc: (n) => `С какими лекарствами и добавками нельзя или опасно сочетать ${n}: антикоагулянты, препараты от диабета, иммунодепрессанты и другие — с пояснением.`,
    home: 'Главная', interactions: 'Взаимодействия', guides: 'Руководства'
  }
};
// The text of the other languages uses {n} for the name and {l} for the scientific name.
const fill = (template) => (n, l) => template.replaceAll('{n}', n).replaceAll('{l}', l);
for (const l of EXTRA_LANGS) {
  T[l] = Object.fromEntries(Object.entries(EXTRA[l].ui).map(([key, v]) => [key, v.includes('{n}') ? fill(v) : v]));
}
for (const l of LANGS) Object.assign(T[l], { homeDesc: HOME_DESC[l], org: SUMMARY[l] });
export const ui = (lang) => T[lang] || T.en;

// Short link labels for the guides, used in the site's footer navigation.
export const GUIDES = {
  'medicinal-mushrooms': { he: 'פטריות מרפא: המדריך המלא', en: 'Medicinal mushrooms: complete guide', es: 'Hongos medicinales: guía completa', ru: 'Лечебные грибы: полное руководство' },
  'which-mushroom': { he: 'איזו פטרייה מתאימה לי?', en: 'Which mushroom is right for me?', es: '¿Qué hongo elegir?', ru: 'Какой гриб выбрать?' },
  'find-by-condition': { he: 'חיפוש פטרייה לפי מצב', en: 'Find a mushroom by condition', es: 'Buscar hongo por afección', ru: 'Подобрать гриб по состоянию', ar: 'ابحث عن فطر حسب الحالة', fr: 'Trouver un champignon par problème', de: 'Pilz nach Beschwerden finden', pt: 'Buscar cogumelo por condição', it: 'Trova un fungo per disturbo' },
  'dosage': { he: 'מינון ואיך לוקחים', en: 'Dosage and how to take them', es: 'Dosis y cómo tomarlos', ru: 'Дозировка и способ приёма' },
  'drug-interactions': { he: 'פטריות מרפא ותרופות', en: 'Mushrooms and medications', es: 'Hongos y medicamentos', ru: 'Грибы и лекарства' },
  'blood-thinners': { he: 'פטריות מרפא ומדללי דם', en: 'Mushrooms and blood thinners', es: 'Hongos y anticoagulantes', ru: 'Грибы и антикоагулянты' },
  'diabetes-medication': { he: 'פטריות מרפא ותרופות לסוכרת', en: 'Mushrooms and diabetes drugs', es: 'Hongos y fármacos para la diabetes', ru: 'Грибы и препараты от диабета' },
  'reishi-vs-lions-mane': { he: 'ריישי או רעמת האריה?', en: "Reishi or Lion's Mane?", es: '¿Reishi o Melena de León?', ru: 'Рейши или ежовик?' },
  'mushrooms-for-sleep': { he: 'פטריות לשינה', en: 'Mushrooms for sleep', es: 'Hongos para dormir', ru: 'Грибы для сна' },
  'mushrooms-for-focus': { he: 'פטריות לריכוז ולזיכרון', en: 'Mushrooms for focus and memory', es: 'Hongos para la concentración', ru: 'Грибы для концентрации' },
  'mushrooms-for-energy': { he: 'פטריות לאנרגיה ולספורט', en: 'Mushrooms for energy', es: 'Hongos para la energía', ru: 'Грибы для энергии' },
  'antidepressants': { he: 'פטריות מרפא ונוגדי דיכאון', en: 'Mushrooms and antidepressants', es: 'Hongos y antidepresivos', ru: 'Грибы и антидепрессанты' },
  'who-should-avoid': { he: 'מי לא צריך לקחת?', en: 'Who should not take them?', es: '¿Quién no debe tomarlos?', ru: 'Кому нельзя?' }
};
for (const l of EXTRA_LANGS) {
  for (const [slug, label] of Object.entries(EXTRA[l].guides)) GUIDES[slug][l] = label;
}

export const homePath = (lang) => `/${lang}`;
export const mushroomPath = (lang, id, tab) => `/${lang}/mushrooms/${id}${tab === 'interactions' ? '/interactions' : ''}`;
export const aboutPath = (lang) => `/${lang}/about`;
export const ABOUT_LABEL = { he: 'אודות', en: 'About', es: 'Acerca de', ru: 'О сайте', ...extra('about') };
export const guidePath = (lang, slug) => `/${lang}/guides/${slug}`;

// Long German compounds may break here (soft hyphen), so they can stay large on phones.
export const hyphenate = (name) => (name || '').replace('Schmetterlingstramete', 'Schmetterlings\u00ADtramete').replace('Igelstachelbart', 'Igelstachel\u00ADbart');
// Approximate width, in em, of the longest unbreakable part of a name. Cyrillic letters are wider.
export const nameWidth = (name) => Math.max(1, ...hyphenate(name).split(/[\s\u00AD]+/).map((part) => part.length * (/[\u0400-\u04FF]/.test(part) ? 0.7 : 0.6)));
export const nameOf = (lang, id, fallback) => (NAMES[lang] && NAMES[lang][id]) || fallback || id;

// Google cuts long titles, so the site name is added only where it fits.
const pageTitle = (title) => (title.length <= 52 ? `${title} | Wise Fungi` : title);
export const imageAlt = (lang, id, latin) => `${nameOf(lang, id)} (${latin || ALIASES[id][0]})`;

const ORG_ID = `${BASE_URL}/#organization`;
export const organization = (lang) => ({
  '@type': 'Organization', '@id': ORG_ID, name: 'Wise Fungi', url: BASE_URL,
  logo: `${BASE_URL}/favicon.png`, description: ui(lang).org,
  knowsAbout: MUSHROOM_IDS.map((id) => `${nameOf(lang, id)} (${ALIASES[id][0]})`)
});

const crumbs = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: BASE_URL + path }))
});

const alternates = (pathFor) => Object.fromEntries(LANGS.map((l) => [l, BASE_URL + pathFor(l)]));

export function homeMeta(lang) {
  const t = ui(lang);
  return {
    lang, title: pageTitle(t.homeTitle), description: t.homeDesc, path: homePath(lang),
    alternates: alternates(homePath), locale: LOCALES[lang], image: `${BASE_URL}/og/home.jpg`,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        organization(lang),
        { '@type': 'WebSite', '@id': `${BASE_URL}/#website`, name: 'Wise Fungi', url: BASE_URL, inLanguage: LANGS, publisher: { '@id': ORG_ID },
          potentialAction: { '@type': 'SearchAction', target: { '@type': 'EntryPoint', urlTemplate: `${BASE_URL}${homePath(lang)}?q={search_term_string}` }, 'query-input': 'required name=search_term_string' } },
        {
          '@type': 'CollectionPage', name: t.homeTitle, description: t.homeDesc, url: BASE_URL + homePath(lang), inLanguage: lang,
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: MUSHROOM_IDS.map((id, i) => ({ '@type': 'ListItem', position: i + 1, name: nameOf(lang, id), url: BASE_URL + mushroomPath(lang, id) }))
          }
        }
      ]
    }
  };
}

export function mushroomMeta(lang, id, tab, mushroom = {}) {
  const t = ui(lang);
  const name = nameOf(lang, id, mushroom.name);
  const latin = mushroom.scientific_name || (ALIASES[id] || [name])[0];
  const isInt = tab === 'interactions';
  const path = mushroomPath(lang, id, tab);
  const title = isInt ? t.intTitle(name) : t.infoTitle(name, latin);
  const description = isInt ? t.intDesc(name) : t.infoDesc(name, latin);
  const image = MUSHROOM_IDS.includes(id) ? `${BASE_URL}/og/${id}.jpg` : `${BASE_URL}/og/home.jpg`;
  const trail = [[t.home, homePath(lang)], [name, mushroomPath(lang, id)]];
  if (isInt) trail.push([t.interactions, path]);
  return {
    lang, title: pageTitle(title), description, path, locale: LOCALES[lang], image,
    alternates: alternates((l) => mushroomPath(l, id, tab)),
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        organization(lang),
        {
          '@type': 'Article', headline: title, description, url: BASE_URL + path, mainEntityOfPage: BASE_URL + path, image, inLanguage: lang,
          author: { '@id': ORG_ID }, publisher: { '@id': ORG_ID },
          about: { '@type': 'Thing', name, alternateName: (ALIASES[id] || []).filter((a) => a !== name) }
        },
        crumbs(trail)
      ]
    }
  };
}

export function aboutMeta(lang, { title, description }) {
  const url = BASE_URL + aboutPath(lang);
  return {
    lang, title, description, path: aboutPath(lang), locale: LOCALES[lang], image: `${BASE_URL}/og/home.jpg`,
    alternates: alternates(aboutPath),
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        organization(lang),
        { '@type': 'AboutPage', name: title, description, url, inLanguage: lang, about: { '@id': ORG_ID }, publisher: { '@id': ORG_ID } },
        crumbs([[ui(lang).home, homePath(lang)], [title, aboutPath(lang)]])
      ]
    }
  };
}

export function guideMeta(lang, slug, { title, description, faq = [], published = '2026-12-27', updated }, mushroom) {
  const t = ui(lang);
  const path = guidePath(lang, slug);
  const image = `${BASE_URL}/og/${mushroom || 'home'}.jpg`;
  const graph = [
    organization(lang),
    {
      '@type': 'Article', headline: title, description, url: BASE_URL + path, mainEntityOfPage: BASE_URL + path, image, inLanguage: lang,
      datePublished: published, dateModified: updated || published, author: { '@id': ORG_ID }, publisher: { '@id': ORG_ID }
    },
    crumbs([[t.home, homePath(lang)], [title, path]])
  ];
  if (faq.length) {
    graph.push({ '@type': 'FAQPage', inLanguage: lang, mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  }
  return {
    lang, title: pageTitle(title), description, path, locale: LOCALES[lang], image,
    alternates: alternates((l) => guidePath(l, slug)), schema: { '@context': 'https://schema.org', '@graph': graph }
  };
}
