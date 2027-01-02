// Everything the admin panel saves: texts, interactions and design. Only what was changed is
// written, and what stood there before is kept in admin_history, so every save can be undone.
import { db, sql } from '@vercel/postgres';
import { isAdminToken } from './_lib/auth.js';
import { loadFungi } from './_lib/load_fungi.js';
import { isOverlay } from './_lib/i18n/index.js';
import { addMushrooms } from './_lib/added/index.js';
import { INTERACTIONS } from './_lib/added/interactions.js';
import { MUSHROOMS } from './_lib/added/text.js';
import { PICTURES } from './_lib/pictures.js';
import { correctInteractions } from './_lib/corrections.js';
import { fieldOf } from './_lib/saved_translations.js';
import { localizeKeywords } from './_lib/keywords.js';
import { translateKeywords, translateName, translateText, translateValue } from './_lib/translate.js';
import { DB_LANGS, EXTRA_LANGS } from '../src/seo/site.js';
import { DESIGN_KEY, cleanDesign } from '../src/design.js';

const COLUMNS = {
  name: 'name', subtitle: 'tagline', about: 'about_this_mushroom', usage: 'how_to_use', dosage: 'recommended_dosage',
  keywords: 'search_keywords', benefits: 'benefits_override', conditions: 'conditions_override',
  contraindications: 'contraindications_override', doctor_consultation: 'doctor_consultations_override'
};
const JSON_FIELDS = ['benefits', 'conditions', 'contraindications', 'doctor_consultation'];
const LISTS = [...JSON_FIELDS, 'keywords'];
const DETAILS = ['about', 'usage', 'dosage', ...JSON_FIELDS];
const TRANSLATED = ['name', 'subtitle', 'keywords', ...DETAILS];
const translateField = { name: (v, from, to, slug) => translateName(v, from, to, slug), keywords: (v, from, to, slug, before, known) => translateKeywords(v, from, to, before, known) };
const UI_KEYS = ['hero_title', 'hero_subtitle', 'search_placeholder'];
const CATEGORIES = ['do_not_combine', 'use_caution', 'potential_synergy', 'insufficient'];
const HISTORY_KEPT = 300;

class BadRequest extends Error {}
const check = (ok, message) => { if (!ok) throw new BadRequest(message); };
const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

// ---------- the database, one transaction ----------
const ROW = Object.entries(COLUMNS).map(([field, column]) => `ft.${column}${JSON_FIELDS.includes(field) ? '::text' : ''} AS ${field}`).join(', ');

const readRow = async (client, slug, lang) => (await client.query(
  `SELECT ${ROW} FROM fungi_translations ft JOIN fungi f ON f.id = ft.fungi_id WHERE f.slug = $1 AND ft.language_code = $2`, [slug, lang]
)).rows[0] ?? null;

// `row` holds the columns as readRow returns them: lists are already JSON text.
async function writeRow(client, slug, lang, row) {
  const fields = Object.keys(row);
  const values = fields.map((f) => row[f]);
  const { rowCount } = await client.query(
    `UPDATE fungi_translations SET ${fields.map((f, i) => `${COLUMNS[f]} = $${i + 3}`).join(', ')}, updated_at = CURRENT_TIMESTAMP
     WHERE fungi_id = (SELECT id FROM fungi WHERE slug = $1) AND language_code = $2`, [slug, lang, ...values]
  );
  if (rowCount) return;
  await client.query(
    `INSERT INTO fungi_translations (fungi_id, language_code, ${fields.map((f) => COLUMNS[f]).join(', ')})
     SELECT id, $2, ${fields.map((_, i) => `$${i + 3}`).join(', ')} FROM fungi WHERE slug = $1`, [slug, lang, ...values]
  );
}

const readUi = async (client, key) => (await client.query('SELECT lang, value FROM ui_translations WHERE key = $1', [key])).rows;
const writeUi = (client, key, lang, value) => client.query(
  'INSERT INTO ui_translations (key, lang, value) VALUES ($1, $2, $3) ON CONFLICT (key, lang) DO UPDATE SET value = EXCLUDED.value', [key, lang, value]
);

// Remembers each thing the first time it is about to be changed.
function recorder(client) {
  const before = { rows: [], latin: [], ui: [] };
  const seen = new Set();
  const once = async (id, read) => { if (!seen.has(id)) { seen.add(id); await read(); } };
  return {
    before,
    row: (slug, lang) => once(`row ${slug} ${lang}`, async () => before.rows.push({ slug, lang, row: await readRow(client, slug, lang) })),
    latin: (slug) => once(`latin ${slug}`, async () => {
      const { rows } = await client.query('SELECT scientific_name FROM fungi WHERE slug = $1', [slug]);
      before.latin.push({ slug, value: rows[0].scientific_name });
    }),
    ui: (key) => once(`ui ${key}`, async () => before.ui.push({ key, rows: await readUi(client, key) }))
  };
}

const createHistory = () => sql`
  CREATE TABLE IF NOT EXISTS admin_history (
    id SERIAL PRIMARY KEY, created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP, summary JSONB NOT NULL, before JSONB NOT NULL
  );`;

async function inTransaction(summary, work) {
  await createHistory();
  const client = await db.connect();
  try {
    await client.query('BEGIN');
    const record = recorder(client);
    await work(client, record);
    const { rows } = await client.query(
      'INSERT INTO admin_history (summary, before) VALUES ($1, $2) RETURNING id', [JSON.stringify(summary), JSON.stringify(record.before)]
    );
    await client.query('DELETE FROM admin_history WHERE id <= $1', [rows[0].id - HISTORY_KEPT]);
    await client.query('COMMIT');
    return rows[0].id;
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

// ---------- saving texts ----------
function checkTexts({ lang, ui = {}, mushrooms = {}, interactions = {} }) {
  check(DB_LANGS.includes(lang), 'This language is translated from the others and is not edited by itself.');
  check([ui, mushrooms, interactions].every(isObject), 'Bad request');
  for (const [key, value] of Object.entries(ui)) check(UI_KEYS.includes(key) && typeof value === 'string', `Unknown text: ${key}`);
  for (const fields of Object.values(mushrooms)) {
    check(isObject(fields), 'Bad request');
    for (const [field, value] of Object.entries(fields)) {
      if (LISTS.includes(field)) check(Array.isArray(value) && value.every((x) => typeof x === 'string'), `Bad list: ${field}`);
      else check((field in COLUMNS || field === 'scientific_name') && typeof value === 'string', `Unknown field: ${field}`);
    }
    for (const field of ['name', 'scientific_name']) check(!(field in fields) || fields[field].trim(), 'A mushroom must have a name.');
  }
  for (const data of Object.values(interactions)) {
    check(isObject(data) && CATEGORIES.every((c) => Array.isArray(data[c] ?? []) && (data[c] ?? []).every(isObject)), 'Bad interactions');
  }
}

const toColumns = (fields) => Object.fromEntries(
  Object.entries(fields).filter(([f]) => f in COLUMNS).map(([f, v]) => [f, JSON_FIELDS.includes(f) ? JSON.stringify(v) : v])
);
const isEmpty = (v) => v === null || v === undefined || v === '' || v === '[]';

async function writeMushroom(client, record, slug, lang, fields) {
  const { rows } = await client.query('SELECT 1 FROM fungi WHERE slug = $1', [slug]);
  const inCode = MUSHROOMS[slug];
  if (!rows.length) {
    check(inCode, `Unknown mushroom: ${slug}`);
    // A mushroom whose text lives in code gets its rows with its first save.
    await client.query(
      `INSERT INTO fungi (slug, scientific_name, featured_image, status, sort_order)
       SELECT $1::varchar, $2::varchar, $3::varchar, status, (SELECT MAX(sort_order) + 1 FROM fungi) FROM fungi WHERE slug = 'reishi'`, [slug, inCode.scientific_name, PICTURES[slug].card]
    );
  }
  await record.row(slug, lang);
  const row = await readRow(client, slug, lang);
  // Text that the site shows from code, because the row is missing or empty, is saved with
  // the edit. Otherwise a row with one field would hide all the others.
  let base = {};
  if (!row) base = inCode ? flatten(addMushrooms(lang, {})[slug]) : {};
  else if (DETAILS.every((f) => isEmpty(row[f]))) base = pickDetails(flatten((await loadFungi(lang, { fromDb: true }))[slug]));
  const columns = toColumns({ ...base, ...fields });
  if (Object.keys(columns).length) await writeRow(client, slug, lang, columns);
  if (fields.scientific_name) {
    await record.latin(slug);
    await client.query('UPDATE fungi SET scientific_name = $2 WHERE slug = $1', [slug, fields.scientific_name]);
  }
}
const flatten = (m) => Object.fromEntries(Object.keys(COLUMNS).map((f) => [f, m.detailed_data[f] ?? m[f]]).filter(([, v]) => v !== undefined && v !== null));
const pickDetails = (fields) => Object.fromEntries(Object.entries(fields).filter(([f]) => DETAILS.includes(f)));

// Every new or changed interaction gets its words in the other languages too.
async function translateInteractions(data, before, from, others) {
  const old = new Set(CATEGORIES.flatMap((c) => before?.[c] ?? []).flatMap((i) => [i.name?.[from], i.why?.[from]]));
  const all = async (words) => {
    if (!words?.[from] || old.has(words[from])) return words;
    return { ...words, ...Object.fromEntries(await Promise.all(others.map(async (l) => [l, await translateText(words[from], from, l)]))) };
  };
  return Object.fromEntries(await Promise.all(Object.entries(data).map(async ([category, items]) => [
    category, Array.isArray(items) ? await Promise.all(items.map(async (i) => ({ ...i, name: await all(i.name), why: await all(i.why) }))) : items
  ])));
}

// Works out every text in every language before anything is written. Writes nothing.
async function translateAll({ lang, ui = {}, mushrooms = {} }) {
  const others = [...DB_LANGS, ...EXTRA_LANGS].filter((l) => l !== lang);
  const slugs = Object.keys(mushrooms).filter((slug) => TRANSLATED.some((f) => f in mushrooms[slug]));
  const pages = slugs.length ? Object.fromEntries(await Promise.all([lang, ...others].map(async (l) => [l, await loadFungi(l)]))) : {};
  const out = {};
  await Promise.all(others.map(async (to) => {
    out[to] = { ui: {}, mushrooms: {} };
    for (const [key, value] of Object.entries(ui)) out[to].ui[key] = value && await translateText(value, lang, to);
    await Promise.all(slugs.map(async (slug) => {
      const fields = Object.entries(mushrooms[slug]).filter(([f]) => TRANSLATED.includes(f));
      out[to].mushrooms[slug] = Object.fromEntries(await Promise.all(fields.map(async ([f, value]) => [
        f, await (translateField[f] ? translateField[f](value, lang, to, slug, fieldOf(pages[lang][slug], f), fieldOf(pages[to][slug], f))
          : translateValue(value, lang, to, fieldOf(pages[lang][slug], f), fieldOf(pages[to][slug], f)))
      ])));
    }));
  }));
  return out;
}

async function saveTexts(body) {
  checkTexts(body);
  const { lang, ui = {}, mushrooms = {}, interactions = {}, translate } = body;
  for (const fields of Object.values(mushrooms)) if (fields.keywords) fields.keywords = localizeKeywords(lang, fields.keywords);
  const others = [...DB_LANGS, ...EXTRA_LANGS].filter((l) => l !== lang);
  const translated = translate ? await translateAll(body) : {};
  const allInteractions = {};
  for (const [slug, data] of Object.entries(interactions)) {
    let now;
    try { now = correctInteractions(slug, JSON.parse((await readUi(sql, `int_${slug}`))[0].value)); } catch { now = INTERACTIONS[slug]; }
    allInteractions[slug] = translate ? await translateInteractions(data, now, lang, others) : data;
  }
  const summary = {
    kind: 'text', lang, translated: Boolean(translate), ui: Object.keys(ui), interactions: Object.keys(interactions),
    mushrooms: Object.fromEntries(Object.entries(mushrooms).map(([slug, f]) => [slug, Object.keys(f)]))
  };
  return inTransaction(summary, async (client, record) => {
    const english = lang === 'en' ? mushrooms : translated.en?.mushrooms;
    for (const [l, texts] of Object.entries({ ...translated, [lang]: { ui, mushrooms } })) {
      for (const [key, value] of Object.entries(texts.ui)) {
        await record.ui(key);
        // An empty text goes back to the site's own.
        if (value.trim()) await writeUi(client, key, l, value);
        else await client.query('DELETE FROM ui_translations WHERE key = $1 AND lang = $2', [key, l]);
      }
      for (const [slug, fields] of Object.entries(texts.mushrooms)) {
        if (!Object.keys(fields).length) continue;
        if (!isOverlay(l)) { await writeMushroom(client, record, slug, l, fields); continue; }
        const key = `tr_${l}_${slug}`;
        await record.ui(key);
        let saved = {};
        try { saved = JSON.parse((await readUi(client, key))[0].value); } catch { /* the first translation */ }
        for (const [f, text] of Object.entries(fields)) saved[f] = { en: english[slug][f], text };
        await writeUi(client, key, 'all', JSON.stringify(saved));
      }
    }
    for (const [slug, data] of Object.entries(allInteractions)) {
      const key = `int_${slug}`;
      await record.ui(key);
      // Each interaction holds all its languages, so every row of it is the same.
      await client.query('UPDATE ui_translations SET value = $2 WHERE key = $1', [key, JSON.stringify(data)]);
      await writeUi(client, key, 'all', JSON.stringify(data));
    }
  });
}

const saveDesign = ({ design }) => {
  check(isObject(design), 'Bad design');
  return inTransaction({ kind: 'design' }, async (client, record) => {
    await record.ui(DESIGN_KEY);
    await writeUi(client, DESIGN_KEY, 'all', JSON.stringify(cleanDesign(design)));
  });
};

async function restore({ id }) {
  check(Number.isInteger(id), 'Bad request');
  await createHistory();
  const { rows: [entry] } = await sql`SELECT summary, before, created_at FROM admin_history WHERE id = ${id}`;
  check(entry, 'This version is no longer kept.');
  const { before } = entry;
  return inTransaction({ ...entry.summary, restored: entry.created_at }, async (client, record) => {
    for (const { slug, lang, row } of before.rows) {
      await record.row(slug, lang);
      if (row) await writeRow(client, slug, lang, row);
      else await client.query('DELETE FROM fungi_translations WHERE language_code = $2 AND fungi_id = (SELECT id FROM fungi WHERE slug = $1)', [slug, lang]);
    }
    for (const { slug, value } of before.latin) {
      await record.latin(slug);
      await client.query('UPDATE fungi SET scientific_name = $2 WHERE slug = $1', [slug, value]);
    }
    for (const { key, rows } of before.ui) {
      await record.ui(key);
      await client.query('DELETE FROM ui_translations WHERE key = $1', [key]);
      for (const r of rows) await writeUi(client, key, r.lang, r.value);
    }
  });
}

async function history() {
  await createHistory();
  return (await sql`SELECT id, created_at, summary FROM admin_history ORDER BY id DESC LIMIT 100`).rows;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (!isAdminToken(req.headers.authorization)) return res.status(401).json({ error: 'Unauthorized' });
  const body = req.body || {};
  try {
    switch (body.action) {
      case 'save_texts': return res.status(200).json({ id: await saveTexts(body) });
      case 'save_design': return res.status(200).json({ id: await saveDesign(body) });
      case 'restore': return res.status(200).json({ id: await restore(body) });
      case 'history': return res.status(200).json({ history: await history() });
      default: return res.status(400).json({ error: 'Unknown action' });
    }
  } catch (err) {
    if (err instanceof BadRequest) return res.status(400).json({ error: err.message });
    console.error('Admin save failed:', err);
    const translation = /^translation:/.test(err.message) || err.name === 'TimeoutError';
    return res.status(500).json({ error: translation ? 'translation' : 'save' });
  }
}
