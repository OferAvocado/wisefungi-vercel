import { sql } from '@vercel/postgres';
import { correctUi } from './_lib/corrections.js';
import { isOverlay, translateUi } from './_lib/i18n/index.js';
import { addInteractions } from './_lib/added/index.js';

export default async function handler(req, res) {
  // Allow cross-origin requests for testing
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const lang = req.query.lang || 'he';

  try {
    if (isOverlay(lang)) {
      // Interactions hold every language in one value, so any row will do. The rest
      // of the 'all' rows are the site's design. Texts of the home page come from src/locales,
      // unless a translation was saved from the admin panel.
      const { rows } = await sql`
        SELECT key, value FROM ui_translations
        WHERE LEFT(key, 3) <> 'tr_' AND (lang IN ('all', ${lang}) OR (lang = 'he' AND LEFT(key, 4) = 'int_'))
        ORDER BY (lang = 'all');
      `;
      return res.status(200).json(addInteractions(translateUi(lang, correctUi(Object.fromEntries(rows.map((r) => [r.key, r.value]))))));
    }

    const { rows } = await sql`
      SELECT key, value FROM ui_translations WHERE lang = ${lang} OR lang = 'all';
    `;
    
    // Convert to a neat dictionary object for the frontend
    const dict = {};
    const fromDb = req.query.source === 'db';
    rows.forEach(r => {
      // Saved translations are applied by /api/fungi; only the build reads them here.
      if (fromDb || !r.key.startsWith('tr_')) dict[r.key] = r.value;
    });

    // The build reads the database text and adds the text that lives in code itself.
    res.status(200).json(fromDb ? correctUi(dict) : addInteractions(correctUi(dict)));
  } catch (err) {
    console.error('API Error:', err);
    res.status(500).json({ error: 'Internal Database Error' });
  }
}
