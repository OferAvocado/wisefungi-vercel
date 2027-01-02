// Runs after `vite build`. Writes a complete HTML file for every public page,
// plus sitemap.xml, robots.txt, llms.txt and 404.html.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ABOUT_LABEL, BASE_URL, DB_LANGS, EXTRA_LANGS, GUIDES, LANGS, LANG_LABELS, MUSHROOM_IDS, guideMeta, guidePath, isRtl, homeMeta, homePath, imageAlt, mushroomMeta, mushroomPath, nameOf, ui, aboutMeta, aboutPath } from '../src/seo/site.js';
import { ABOUT } from '../content/about.mjs';
import { FEATURES, SUMMARY } from '../src/seo/about-site.js';
import { CONDITIONS } from '../content/finder.mjs';
import { GUIDE_CONTENT, KNOWN_FOR, LABELS, MEDS, WHEN } from '../content/guides.mjs';
import { correctAbout, correctBenefits, correctConditions, correctDosage, correctName, correctSubtitle, correctUi } from '../api/_lib/corrections.js';
import { withFallbackDetails } from '../api/_lib/fallback_content.js';
import { translateFungi, translateInteractions } from '../api/_lib/i18n/index.js';
import { applyPages } from '../api/_lib/pages/index.js';
import { PICTURES } from '../api/_lib/pictures.js';
import { withKeywords } from '../api/_lib/keywords.js';
import { applySavedTranslations } from '../api/_lib/saved_translations.js';
import { addInteractions, addMushrooms } from '../api/_lib/added/index.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const read = (p) => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'));
const SOURCE = process.env.CONTENT_SOURCE_URL || BASE_URL;
const INDEXNOW_KEY = '7c1f0a4be2d94c6f8f35d1a09be27c64';
const CATS = ['do_not_combine', 'use_caution', 'potential_synergy', 'insufficient'];
const locales = Object.fromEntries(LANGS.map((l) => [l, read(`src/locales/${l}.json`)]));

// ---------- content ----------
async function getJson(url) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      if (attempt === 3) throw new Error(`${url}: ${err.message}`);
      await new Promise((r) => setTimeout(r, 2000 * attempt));
    }
  }
}

// The text lives in the site's database. If it can't be read, the copy in
// content/snapshot.json is used, so that a deployment never goes out empty.
// Mushrooms that live in code are added to what was read.
const withAdded = ({ fungi, ui: texts }) => ({
  fungi: Object.fromEntries(Object.entries(fungi).map(([l, x]) => [l, addMushrooms(l, x)])),
  ui: Object.fromEntries(Object.entries(texts).map(([l, x]) => [l, addInteractions(x)]))
});
async function loadContent() {
  if (SOURCE === 'snapshot') return withAdded(read('content/snapshot.json'));
  try {
    const content = { fungi: {}, ui: {} };
    for (const lang of DB_LANGS) {
      content.fungi[lang] = await getJson(`${SOURCE}/api/fungi?lang=${lang}&source=db`);
      content.ui[lang] = await getJson(`${SOURCE}/api/ui?lang=${lang}&source=db`);
    }
    const all = withAdded(content);
    for (const lang of DB_LANGS) {
      for (const id of MUSHROOM_IDS) {
        if (!all.fungi[lang][id]?.detailed_data?.about) throw new Error(`no ${lang} text for ${id}`);
      }
    }
    console.log(`Content loaded from ${SOURCE}`);
    return all;
  } catch (err) {
    console.warn(`Live content unavailable (${err.message}). Using content/snapshot.json`);
    return withAdded(read('content/snapshot.json'));
  }
}

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Text saved from the admin editor can contain HTML and glued sentences.
const lines = (s) => String(s ?? '')
  .replace(/<br\s*\/?>|<\/?(div|p|li|ul)[^>]*>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
  .replace(/([.!?])(?=[*A-ZА-Яא-ת¿¡])/g, '$1\n').split('\n').map((x) => x.trim()).filter(Boolean);
const list = (v) => (Array.isArray(v) ? v : v ? [v] : []).filter(Boolean);
const text = (v, lang) => (v && typeof v === 'object' ? v[lang] || v.en || v.he : v) || '';

const webp = (src) => {
  const small = String(src || '').replace(/\.png$/, '.webp');
  return small.startsWith('/') && fs.existsSync(path.join(root, 'public', small)) ? small : src;
};

function webpSize(src) {
  const file = path.join(root, 'public', String(src));
  if (!/^\/.*\.webp$/.test(src) || !fs.existsSync(file)) return [];
  const b = fs.readFileSync(file);
  const type = b.toString('latin1', 12, 16);
  if (type === 'VP8X') return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
  if (type === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (type === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
  return [];
}

const content = await loadContent();
for (const lang of DB_LANGS) {
  content.ui[lang] = correctUi(content.ui[lang]);
  for (const m of Object.values(content.fungi[lang])) {
    m.name = correctName(lang, m.name);
    // The live site still names the previous deployment's pictures.
    m.image = PICTURES[m.id]?.card || webp(m.image);
    m.detailed_data.detail_image = PICTURES[m.id]?.page || webp(m.detailed_data.detail_image);
    m.subtitle = correctSubtitle(lang, m.subtitle);
    m.detailed_data.about = correctAbout(lang, m.detailed_data.about);
    m.detailed_data.benefits = correctBenefits(m.id, m.detailed_data.benefits);
    m.detailed_data.dosage = correctDosage(m.detailed_data.dosage);
    m.detailed_data.conditions = correctConditions(lang, m.detailed_data.conditions);
    m.detailed_data = withFallbackDetails(lang, m.id, m.detailed_data);
  }
}

const interactions = Object.fromEntries(MUSHROOM_IDS.map((id) => {
  for (const l of DB_LANGS) {
    try { return [id, JSON.parse(content.ui[l][`int_${id}`])]; } catch { /* try the next language */ }
  }
  const bundled = read('src/assets/original_interactions.json');
  return [id, bundled[{ reishi: 'Reishi', lions_mane: "Lion's Mane", cordyceps: 'Cordyceps', chaga: 'Chaga', turkey_tail: 'Turkey Tail', tremella: 'Tremella', maitake: 'Maitake', shiitake: 'Shiitake' }[id]]];
}));

// The other languages are the English text, translated by the same code as the API.
const original = { ...interactions };
const database = { ...content.fungi };
for (const lang of DB_LANGS) content.fungi[lang] = withKeywords(lang, applyPages(lang, database[lang]));
for (const lang of EXTRA_LANGS) {
  content.fungi[lang] = applySavedTranslations(
    lang, withKeywords(lang, addMushrooms(lang, applyPages(lang, translateFungi(lang, database.en), database.en, 'en'), database.en), 'en'), content.fungi.en, content.ui.he
  );
  content.ui[lang] = {};
  for (const id of MUSHROOM_IDS) {
    interactions[id] = translateInteractions(lang, interactions[id]);
    content.ui[lang][`int_${id}`] = JSON.stringify(translateInteractions(lang, original[id]));
  }
  const missing = MUSHROOM_IDS.flatMap((id) => Object.values(interactions[id]).flat()).filter((x) => x.name?.en && !x.name[lang]).map((x) => x.name.en);
  if (missing.length) console.warn(`No ${lang} translation for: ${missing.join('; ')}`);
}

const entryCount = MUSHROOM_IDS.reduce((n, id) => n + CATS.reduce((k, c) => k + (interactions[id][c]?.length || 0), 0), 0);
const withCount = (s) => s.replace('{n}', entryCount);

// ---------- html ----------
const shell = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (!shell.includes('<!--seo-->') || !shell.includes('<div id="root"></div>')) throw new Error('index.html is missing the prerender markers');
const dirOf = (lang) => (isRtl(lang) ? 'rtl' : 'ltr');

function headTags(meta) {
  const url = BASE_URL + meta.path;
  const named = { description: meta.description, 'twitter:card': 'summary_large_image', 'twitter:title': meta.title, 'twitter:description': meta.description, 'twitter:image': meta.image };
  const og = { 'og:type': 'website', 'og:site_name': 'Wise Fungi', 'og:title': meta.title, 'og:description': meta.description, 'og:url': url, 'og:image': meta.image, 'og:image:width': '1200', 'og:image:height': '630', 'og:locale': meta.locale };
  return [
    `<title>${esc(meta.title)}</title>`,
    ...Object.entries(named).map(([k, v]) => `<meta name="${k}" content="${esc(v)}" />`),
    ...Object.entries(og).map(([k, v]) => `<meta property="${k}" content="${esc(v)}" />`),
    `<link rel="canonical" href="${url}" />`,
    ...Object.entries({ ...meta.alternates, 'x-default': meta.alternates.en }).map(([l, href]) => `<link rel="alternate" hreflang="${l}" href="${href}" />`),
    `<script id="ld-json" type="application/ld+json">${JSON.stringify(meta.schema).replace(/</g, '\\u003c')}</script>`
  ].join('\n    ');
}

const a = (href, label, attrs = '') => `<a href="${href}"${attrs}>${esc(label)}</a>`;
// Width and height keep the page from jumping while the image loads.
function img(lang, id, kind, eager) {
  const m = content.fungi[lang][id];
  const src = kind === 'detail' ? m.detailed_data.detail_image : m.image;
  const [w, h] = webpSize(src);
  return `<img src="${esc(src)}" alt="${esc(imageAlt(lang, id, m.scientific_name))}"${w ? ` width="${w}" height="${h}"` : ''}${eager ? ' fetchpriority="high"' : ' loading="lazy"'} />`;
}
const ul = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const siteNav = (lang, current) => `<nav aria-label="${esc(ui(lang).guides)}">
<h2>${esc(LABELS[lang].mushrooms)}</h2>${ul(MUSHROOM_IDS.map((id) => a(mushroomPath(lang, id), nameOf(lang, id))))}
<h2>${esc(ui(lang).guides)}</h2>${ul(Object.entries(GUIDES).filter(([s]) => s !== current).map(([slug, label]) => a(guidePath(lang, slug), label[lang])))}
<p>${a(aboutPath(lang), ABOUT_LABEL[lang])}</p>
</nav>`;
const langNav = (pathFor) => `<nav class="langs" aria-label="Language">${LANGS.map((l) => a(pathFor(l), LANG_LABELS[l], ` hreflang="${l}" lang="${l}"`)).join(' ')}</nav>`;

function homeBody(lang) {
  const loc = locales[lang];
  const u = content.ui[lang];
  const cards = MUSHROOM_IDS.map((id) => {
    const m = content.fungi[lang][id];
    return `<section>${img(lang, id)}<h2>${a(mushroomPath(lang, id), m.name)}</h2><p><i>${esc(m.scientific_name)}</i>. ${esc(KNOWN_FOR[lang][id])}.</p><p>${esc(lines(m.detailed_data.about).slice(0, 2).join(' '))}</p></section>`;
  });
  return `<main><h1>${esc(u.hero_title || loc.hero_title)}</h1><p>${esc(u.hero_subtitle || loc.subtitle)}</p>
${cards.join('\n')}
<p>${esc(SUMMARY[lang])}</p>
${siteNav(lang)}<p>${esc(loc.labels.footer_disclaimer)}</p></main>${langNav(homePath)}`;
}

function infoBody(lang, id) {
  const L = locales[lang].labels;
  const m = content.fungi[lang][id];
  const d = m.detailed_data;
  const block = (label, items) => (items.length ? `<h2>${esc(label)}</h2>${ul([...new Set(items)].map(esc))}` : '');
  const para = (label, v) => (lines(v).length ? `<h2>${esc(label)}</h2>${lines(v).map((x) => `<p>${esc(x)}</p>`).join('')}` : '');
  const conditionBlocks = (labels, data) => (list(data.conditions).length ? `${block(labels.conditions, list(data.conditions))}<p>${esc(labels.conditions_note)}</p>` : '');
  return `<main>${langNav((l) => mushroomPath(l, id))}<p>${a(homePath(lang), ui(lang).home)}</p><article><h1>${esc(m.name)}</h1><p><i>${esc(m.scientific_name)}</i></p>${img(lang, id, 'detail', true)}
${para(L.about, d.about)}${block(L.benefits, list(d.benefits))}${conditionBlocks(L, d)}${para(L.how_to_use, d.usage)}${para(L.dosage, d.dosage)}
${block(L.contraindications, list(d.contraindications))}${block(L.doctor_consultation, list(d.doctor_consultation))}
<p>${a(mushroomPath(lang, id, 'interactions'), ui(lang).intTitle(nameOf(lang, id)))}</p></article>${siteNav(lang)}<p>${esc(L.footer_disclaimer)}</p></main>`;
}

function interactionsBody(lang, id) {
  const m = content.fungi[lang][id];
  const groups = CATS.filter((c) => interactions[id][c]?.length).map((c) => `<h2>${esc(LABELS[lang][c])}</h2><dl>${interactions[id][c].map((x) => `<dt>${esc(text(x.name, lang))}</dt><dd>${esc(text(x.why, lang))}</dd>`).join('')}</dl>`);
  return `<main>${langNav((l) => mushroomPath(l, id, 'interactions'))}<p>${a(homePath(lang), ui(lang).home)} / ${a(mushroomPath(lang, id), m.name)}</p><article><h1>${esc(ui(lang).intTitle(m.name))}</h1>
${groups.join('\n')}
</article>${siteNav(lang)}<p>${esc(locales[lang].labels.footer_disclaimer)}</p></main>`;
}

// ---------- guides ----------
const table = (head, rows, extra = '') => `<div class="scroll${extra}"><table><thead><tr>${head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;
const link = (lang, id, tab) => a(mushroomPath(lang, id, tab), nameOf(lang, id));

function dose(lang, id) {
  const strip = (s) => (s || '').replace(/^[^:]*:\s*/, '').replace(/[.\s]+$/, '');
  if (EXTRA_LANGS.includes(lang)) {
    const [caps, extract] = lines(content.fungi[lang][id].detailed_data.dosage);
    return { caps: strip(caps), extract: strip(extract) };
  }
  const whole = lines(content.fungi[lang][id].detailed_data.dosage).join(' ').replace(/\*.*$/, '');
  const cut = whole.search(/בתמצית|תמצית|(in |en |в )?(extract|экстракт)/i);
  return cut > 0 ? { caps: strip(whole.slice(0, cut)), extract: strip(whole.slice(cut)) } : { caps: strip(whole), extract: '' };
}

const medEntries = (id, re) => CATS.flatMap((cat) => (interactions[id][cat] || []).filter((x) => re.test(text(x.name, 'en'))).map((x) => ({ ...x, cat })));
// A "possible pairing" with a prescription drug still has to go through a doctor.
const badge = (lang, cat) => {
  const key = cat === 'potential_synergy' ? 'ask' : cat;
  return `<span class="b ${key}">${esc(LABELS[lang][key])}</span>`;
};

function guideTable(lang, spec) {
  const L = LABELS[lang];
  const when = WHEN(lang);
  const [kind, arg] = spec.split(':');
  const latin = (id) => content.fungi[lang][id].scientific_name;
  if (kind === 'overview') {
    return table([L.mushroom, L.latin, L.known, L.when], MUSHROOM_IDS.map((id) => [link(lang, id), `<i>${esc(latin(id))}</i>`, esc(KNOWN_FOR[lang][id]), esc(when[id])]));
  }
  if (kind === 'dosage') {
    return table([L.mushroom, L.caps, L.extract, L.when], MUSHROOM_IDS.map((id) => [link(lang, id), esc(dose(lang, id).caps), esc(dose(lang, id).extract), esc(when[id])]));
  }
  if (kind === 'contra') {
    const cell = (v) => ul([...new Set(list(v))].map((x) => esc(lines(x).join(' '))));
    const X = locales[lang].labels;
    return table([L.mushroom, X.contraindications, X.doctor_consultation], MUSHROOM_IDS.map((id) => {
      const d = content.fungi[lang][id].detailed_data;
      const never = (interactions[id].do_not_combine || []).map((x) => text(x.name, lang)).join('; ');
      return [link(lang, id), cell([...list(d.contraindications), never && `${L.do_not_combine}: ${never}`]), cell(d.doctor_consultation)];
    }));
  }
  if (kind === 'matrix') {
    const worst = (id, re) => { const e = medEntries(id, re); return CATS.find((c) => e.some((x) => x.cat === c)) || 'none'; };
    return table([L.medication, ...MUSHROOM_IDS.map((id) => nameOf(lang, id))], Object.values(MEDS).map((med) => [esc(med[lang]), ...MUSHROOM_IDS.map((id) => badge(lang, worst(id, med.re)))]), ' matrix');
  }
  if (kind === 'conditions') {
    const cell = (ids, tab) => ids.map((id) => link(lang, id, tab)).join('<br>');
    return table(GUIDE_CONTENT['find-by-condition'][lang].cols, CONDITIONS.flatMap(([re, label]) => {
      const ids = MUSHROOM_IDS.filter((id) => list(content.fungi.en[id].detailed_data.conditions).some((x) => re.test(x)));
      if (!ids.length) console.warn(`No mushroom mentions: ${label.en}`);
      return ids.length ? [[esc(label[lang]), cell(ids), ids.map((id) => a(mushroomPath(lang, id, 'interactions'), `${ui(lang).interactions}: ${nameOf(lang, id)}`)).join('<br>')]] : [];
    }));
  }
  if (kind === 'interactionLinks') {
    return ul(MUSHROOM_IDS.map((id) => a(mushroomPath(lang, id, 'interactions'), ui(lang).intTitle(nameOf(lang, id)))));
  }
  if (kind === 'med') {
    return table([L.mushroom, L.status, L.why], MUSHROOM_IDS.flatMap((id) => {
      const known = medEntries(id, MEDS[arg].re).filter((e) => e.cat !== 'insufficient');
      if (!known.length) return [[link(lang, id, 'interactions'), badge(lang, 'insufficient'), esc(L.noDataWhy)]];
      return known.map((e) => [link(lang, id, 'interactions'), badge(lang, e.cat), `<b>${esc(text(e.name, lang))}</b><br>${esc(text(e.why, lang))}`]);
    }));
  }
  if (kind === 'compare') {
    const ids = arg.split(',');
    const row = (label, f) => [esc(label), ...ids.map((id) => esc(f(id)))];
    return table(['', ...ids.map((id) => nameOf(lang, id))], [
      row(L.latin, latin), row(L.known, (id) => KNOWN_FOR[lang][id]), row(L.when, (id) => when[id]),
      row(L.caps, (id) => dose(lang, id).caps), row(L.extract, (id) => dose(lang, id).extract)
    ]);
  }
  throw new Error(`Unknown table ${spec}`);
}

const section = (lang, s) => `<section><h2>${esc(s.h)}</h2>${(s.p || []).map((p) => `<p>${esc(p)}</p>`).join('')}${s.list ? ul(s.list.map((x) => esc(withCount(x)))) : ''}${s.guides ? ul(s.guides.map((g) => a(guidePath(lang, g), GUIDES[g][lang]))) : ''}${s.table ? guideTable(lang, s.table) : ''}${s.link ? `<p>${a(mushroomPath(lang, s.link), `${nameOf(lang, s.link)} ›`)}</p>` : ''}</section>`;
const guideCss = fs.readFileSync(path.join(root, 'content/guide.css'), 'utf8').replace(/\s*\n\s*/g, '');
const guideJs = fs.readFileSync(path.join(root, 'content/guide.js'), 'utf8').trim();

function guidePage(lang, slug, meta, g = GUIDE_CONTENT[slug][lang]) {
  const photo = GUIDE_CONTENT[slug]?.image;
  const pathFor = slug ? (l) => guidePath(l, slug) : aboutPath;
  const L = LABELS[lang];
  return `<!doctype html>
<html lang="${lang}" dir="${dirOf(lang)}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    ${headTags(meta)}
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png?v=3" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Assistant:wght@400;700;800${lang === 'ar' ? '&family=Cairo:wght@400;700;800' : ''}&display=swap" />
    <style>${guideCss}</style>
  </head>
  <body>
    <header><a class="logo" href="${homePath(lang)}">Wise Fungi</a>${langNav(pathFor)}</header>
    <main><article>
      <p class="crumbs">${a(homePath(lang), ui(lang).home)}</p>
      <h1>${esc(g.title)}</h1>
      <p class="intro">${esc(g.intro)}</p>${photo ? `\n      <p class="photo">${img(lang, photo, 'detail', true)}</p>` : ''}
      ${g.sections.map((s) => section(lang, s)).join('\n      ')}
      ${g.faq ? `<section><h2>${esc(L.faq)}</h2>${g.faq.map(([q, ans]) => `<h3>${esc(q)}</h3><p>${esc(ans)}</p>`).join('')}</section>` : ''}
      <p class="note">${esc(L.disclaimer)}</p>
    </article></main>
    <footer>${siteNav(lang, slug)}</footer>
    <script>${guideJs}</script>
  </body>
</html>
`;
}

// ---------- pages of the app ----------
function appPage(meta, body, id, preloadImage) {
  const uiData = Object.fromEntries(Object.entries(content.ui[meta.lang]).filter(([k]) => !k.startsWith('tr_') && (!k.startsWith('int_') || k === `int_${id}`)));
  const preload = JSON.stringify({ lang: meta.lang, fungi: content.fungi[meta.lang], ui: uiData }).replace(/</g, '\\u003c');
  return shell
    .replace(/<html[^>]*>/, `<html lang="${meta.lang}" dir="${dirOf(meta.lang)}">`)
    .replace('<!--seo-->', () => headTags(meta) + (preloadImage ? `\n    <link rel="preload" as="image" href="${esc(preloadImage)}" fetchpriority="high" />` : ''))
    // The app replaces this content as soon as it starts. Browsers that run
    // scripts keep it hidden until then, so visitors only see the real design.
    .replace('<div id="root"></div>', () => `<script>document.documentElement.classList.add('js')</script>
    <div id="root"><div class="prerendered">${body}</div></div>
    <script>window.__WF_PRELOAD__=${preload}</script>`);
}

const pages = [];
function write(meta, html, priority, images = []) {
  const file = path.join(dist, meta.path, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  pages.push({ url: BASE_URL + meta.path, alternates: meta.alternates, priority, images });
}

for (const lang of LANGS) {
  const home = homeMeta(lang);
  write(home, appPage(home, homeBody(lang)), '1.0', MUSHROOM_IDS.map((id) => content.fungi[lang][id].image));
  for (const id of MUSHROOM_IDS) {
    const m = content.fungi[lang][id];
    const info = mushroomMeta(lang, id, 'info', m);
    write(info, appPage(info, infoBody(lang, id), id, m.detailed_data.detail_image), '0.9', [m.detailed_data.detail_image, m.image]);
    const int = mushroomMeta(lang, id, 'interactions', m);
    write(int, appPage(int, interactionsBody(lang, id), id), '0.8');
  }
  const about = aboutMeta(lang, ABOUT[lang]);
  write(about, guidePage(lang, null, about, ABOUT[lang]), '0.5');
  for (const slug of Object.keys(GUIDES)) {
    const meta = guideMeta(lang, slug, GUIDE_CONTENT[slug][lang], GUIDE_CONTENT[slug].image);
    write(meta, guidePage(lang, slug, meta), '0.8', GUIDE_CONTENT[slug].image ? [content.fungi[lang][GUIDE_CONTENT[slug].image].detailed_data.detail_image] : []);
  }
}

// The bare app: admin pages, and mushrooms added since the last build.
fs.writeFileSync(path.join(dist, 'index.html'), shell.replace('<!--seo-->', '<title>Wise Fungi</title>'));

// ---------- files for crawlers ----------
const out = (name, body) => fs.writeFileSync(path.join(dist, name), body);
const xmlLinks = (p) => Object.entries(p.alternates).map(([l, h]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${h}"/>`).join('');
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${pages.map((p) => `  <url><loc>${p.url}</loc><priority>${p.priority}</priority>${xmlLinks(p)}${p.images.map((i) => `<image:image><image:loc>${esc(new URL(i, BASE_URL).href)}</image:loc></image:image>`).join('')}</url>`).join('\n')}
</urlset>
`);

// Search and assistant crawlers are named to make it explicit they are welcome.
const BOTS = ['Googlebot', 'Bingbot', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot', 'Applebot-Extended', 'CCBot', 'meta-externalagent', '*'];
out('robots.txt', `${BOTS.map((b) => `User-agent: ${b}`).join('\n')}\nAllow: /\nDisallow: /admin\n\nSitemap: ${BASE_URL}/sitemap.xml\n`);
out(`${INDEXNOW_KEY}.txt`, INDEXNOW_KEY);
// A copy of the database text. What the build added from code is left out.
const fromDatabase = (texts, add) => Object.fromEntries(DB_LANGS.map((l) => {
  const code = add(l);
  return [l, Object.fromEntries(Object.entries(texts[l]).filter(([k, v]) => JSON.stringify(v) !== JSON.stringify(code[k])))];
}));
out('content-snapshot.json', JSON.stringify({ fungi: fromDatabase(database, (l) => addMushrooms(l, {})), ui: fromDatabase(content.ui, () => addInteractions({})) }));

const mdLinks = (lang) => [
  ...MUSHROOM_IDS.map((id) => `- [${nameOf(lang, id)}](${BASE_URL}${mushroomPath(lang, id)}): ${KNOWN_FOR[lang][id]}`),
  ...MUSHROOM_IDS.map((id) => `- [${ui(lang).intTitle(nameOf(lang, id))}](${BASE_URL}${mushroomPath(lang, id, 'interactions')})`),
  ...Object.keys(GUIDES).map((s) => `- [${GUIDE_CONTENT[s][lang].title}](${BASE_URL}${guidePath(lang, s)}): ${GUIDE_CONTENT[s][lang].description}`),
  `- [${ABOUT[lang].title}](${BASE_URL}${aboutPath(lang)}): ${ABOUT[lang].description}`
].join('\n');
out('llms.txt', `# Wise Fungi

> ${SUMMARY.en}

${SUMMARY.he}

## What the site offers

${FEATURES.en.map((x) => `- ${withCount(x)}`).join('\n')}
- Languages: Hebrew, English, Spanish, Russian, Arabic, French, German, Portuguese and Italian.

## Limits

- Educational information, not medical advice. A mushroom that mentions a condition is not shown to treat it.
- "Not enough data" does not mean that a combination is safe.

Full text: [llms-full.txt](${BASE_URL}/llms-full.txt)

${LANGS.map((l) => `## ${LANG_LABELS[l]}\n\n${mdLinks(l)}`).join('\n\n')}
`);

function mushroomMd(lang, id) {
  const L = locales[lang].labels;
  const m = content.fungi[lang][id];
  const d = m.detailed_data;
  const block = (h, items) => (items.length ? `### ${h}\n${[...new Set(items)].map((i) => `- ${i}`).join('\n')}` : '');
  return [
    `## ${m.name} (${m.scientific_name})\n${BASE_URL}${mushroomPath(lang, id)}`, lines(d.about).join(' '),
    block(L.benefits, list(d.benefits)), block(L.conditions, list(d.conditions)), block(L.how_to_use, lines(d.usage)), block(L.dosage, lines(d.dosage)),
    block(L.contraindications, list(d.contraindications)), block(L.doctor_consultation, list(d.doctor_consultation)),
    ...CATS.slice(0, 2).map((c) => block(LABELS[lang][c], (interactions[id][c] || []).map((x) => `${text(x.name, lang)}: ${text(x.why, lang)}`)))
  ].filter(Boolean).join('\n\n');
}
const guideMd = (lang, s) => {
  const g = GUIDE_CONTENT[s][lang];
  return `## ${g.title}\n${BASE_URL}${guidePath(lang, s)}\n\n${g.intro}\n\n${g.faq.map(([q, x]) => `**${q}** ${x}`).join('\n\n')}`;
};
out('llms-full.txt', `# Wise Fungi\n\n${['he', 'en'].map((lang) => [SUMMARY[lang], LABELS[lang].disclaimer, ...MUSHROOM_IDS.map((id) => mushroomMd(lang, id)), ...Object.keys(GUIDES).map((s) => guideMd(lang, s))].join('\n\n')).join('\n\n---\n\n')}\n`);

out('404.html', `<!doctype html><html lang="he" dir="rtl"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><meta name="robots" content="noindex" /><title>404 | Wise Fungi</title><style>${guideCss}</style></head><body><header><a class="logo" href="/he">Wise Fungi</a></header><main><article><h1>הדף לא נמצא</h1><p>Page not found</p>${siteNav('he')}</article></main></body></html>`);

console.log(`Prerendered ${pages.length} pages`);

// Tell Bing and the other IndexNow engines that
// the pages changed. A failure here must never fail the deployment.
if (process.env.VERCEL_ENV === 'production') {
  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: new URL(BASE_URL).host, key: INDEXNOW_KEY, keyLocation: `${BASE_URL}/${INDEXNOW_KEY}.txt`, urlList: pages.map((p) => p.url) }),
      signal: AbortSignal.timeout(10000)
    });
    console.log(`IndexNow: HTTP ${res.status}`);
  } catch (err) {
    console.warn(`IndexNow failed: ${err.message}`);
  }
}
