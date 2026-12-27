import { sql } from '@vercel/postgres';
import { isAdminToken } from './_lib/auth.js';

const fetchApi = fetch;
const sleep = ms => new Promise(r => setTimeout(r, ms));

const hasHebrew = (text) => /[\u0590-\u05FF]/.test(text);
const hasCyrillic = (text) => /[\u0400-\u04FF]/.test(text);
const hasArabic = (text) => /[\u0600-\u06FF]/.test(text);
const latinLangs = ['en', 'es', 'fr', 'de', 'pt', 'it'];
const hasLatinOnly = (text) => /^[a-zA-Z0-9\s.,\/#!$%\^&\*;:{}=\-_`~()?"'’\n\r]*$/.test(text);

const nameOverrides = {
  'ולדה': {
    en: 'Vlada',
    es: 'Vlada',
    ru: 'Влада',
    he: 'ולדה',
    ar: 'فلادا'
  },
  'דרור': {
    en: 'Dror',
    es: 'Dror',
    ru: 'Дрор',
    he: 'דרור',
    ar: 'درور'
  },
  'ניקולטה': {
    en: 'Nicoletta',
    es: 'Nicoletta',
    ru: 'Николетта',
    he: 'ניקולטה',
    ar: 'نيكوليتا'
  },
  'eyli': {
    en: 'Eyli',
    es: 'Eyli',
    ru: 'Eyli',
    he: 'עיילי',
    ar: 'إيلي'
  }
};

function getOverrideName(name, lang) {
  if (!name) return null;
  const normalized = name.trim();
  const lower = normalized.toLowerCase();
  const names = nameOverrides[normalized] || nameOverrides[lower];
  if (!names) return null;
  return names[lang] || (latinLangs.includes(lang) ? names.en : null);
}

const anonymousTranslations = {
  he: 'אנונימי',
  en: 'Anonymous',
  es: 'Anónimo',
  ru: 'Аноним',
  ar: 'مجهول',
  fr: 'Anonyme',
  de: 'Anonym',
  pt: 'Anônimo',
  it: 'Anonimo'
};

function getAnonymousName(name, lang) {
  if (!name) return anonymousTranslations[lang] || '';
  const normalized = name.trim().toLowerCase();
  if (normalized === 'אנונימי' || normalized === 'אנונימית' || normalized === 'anonymous' || normalized === 'anon') {
    return anonymousTranslations[lang] || name;
  }
  return null;
}

function cleanName(translated, lang) {
  if (!translated) return '';
  let cleaned = translated;
  if (lang === 'en') {
    cleaned = cleaned.replace(/^(the|a)?\s*(person|man|woman|user)?\s*named\s+/i, '');
  } else if (lang === 'es') {
    cleaned = cleaned.replace(/^(la|el|una|un)?\s*(persona|hombre|mujer|usuario)?\s*llamad[oa]\s+/i, '');
  } else if (lang === 'ru') {
    cleaned = cleaned.replace(/^(человек|мужчина|женщина|пользователь)\s+по\s+имени\s+/i, '');
  } else if (lang === 'he') {
    cleaned = cleaned.replace(/^(האדם|האיש|האישה|המשתמש)?\s*בשם\s+/i, '');
  }
  cleaned = cleaned.trim().replace(/\.$/, '');
  return cleaned;
}

// Throws when the service is unavailable, so that a failure is never saved as a translation.
async function translateString(text, targetLang, attempt = 1) {
  if (!text) return text;
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`;
  const res = await fetchApi(url, { signal: AbortSignal.timeout(5000) });
  if (res.status === 429 && attempt < 3) {
    await sleep(1000);
    return translateString(text, targetLang, attempt + 1);
  }
  if (!res.ok) throw new Error(`Translation failed: HTTP ${res.status}`);
  const json = await res.json();
  return json[0].map(x => x[0]).join('');
}

async function translateName(name, targetLang) {
  if (!name) return name;
  const override = getOverrideName(name, targetLang);
  if (override) return override;
  const anon = getAnonymousName(name, targetLang);
  if (anon) return anon;

  if (targetLang === 'he' && hasHebrew(name)) return name;
  if (targetLang === 'ru' && hasCyrillic(name)) return name;
  if (targetLang === 'ar' && hasArabic(name)) return name;
  if (latinLangs.includes(targetLang) && hasLatinOnly(name)) return name;

  // Only use prefix if translating a Hebrew name to a non-Hebrew language
  if (hasHebrew(name) && ['en', 'es', 'ru'].includes(targetLang)) {
    const query = `האדם בשם ${name}`;
    const translated = await translateString(query, targetLang);
    return cleanName(translated, targetLang);
  }

  // A Hebrew name is often also a word, so the other languages start from its English spelling
  if (hasHebrew(name)) {
    const english = await translateName(name, 'en');
    return targetLang === 'ar' ? await translateString(english, 'ar') : english;
  }

  // Otherwise translate directly
  return await translateString(name, targetLang);
}

async function translateComment(comment, targetLang) {
  if (!comment) return comment;
  if (targetLang === 'he' && hasHebrew(comment)) return comment;
  if (targetLang === 'ru' && hasCyrillic(comment)) return comment;
  if (targetLang === 'ar' && hasArabic(comment)) return comment;
  if (targetLang === 'en' && hasLatinOnly(comment)) return comment;
  return await translateString(comment, targetLang);
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    await sql`
      CREATE TABLE IF NOT EXISTS reviews (
        id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
        name TEXT NOT NULL DEFAULT 'אנונימי',
        rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
        comment TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

    try {
      await sql`ALTER TABLE reviews ADD COLUMN translations JSONB DEFAULT '{}'::jsonb;`;
    } catch(e) {} // Ignore if column exists

    const { rows: countRows } = await sql`SELECT COUNT(*) FROM reviews;`;
    const count = parseInt(countRows[0].count, 10);
    
    if (count === 0) {
      const defaultReviews = [
        {
          name: 'איציק מאור',
          rating: 5,
          comment: 'פטריה ממש מעולה עזרה לי מאוד לרדת במשקל, לקחתי פעמיים ביום כמו שהומלץ כאן ע״י המומחים וראיתי תוצאות מדהימות!'
        }
      ];

      for (const r of defaultReviews) {
        await sql`
          INSERT INTO reviews (name, rating, comment, created_at, translations)
          VALUES (${r.name}, ${r.rating}, ${r.comment}, NOW(), '{}'::jsonb);
        `;
      }
    }

    if (req.method === 'GET') {
      const { rows } = await sql`
        SELECT id, name, rating, comment, created_at, translations 
        FROM reviews 
        ORDER BY created_at DESC 
        LIMIT 4;
      `;
      
      for (let r of rows) {
        const trans = r.translations || {};
        let rowUpdated = false;
        const missing = ['en', 'es', 'ru', 'he', 'ar', 'fr', 'de', 'pt', 'it'].filter((lang) => !trans[lang]);
        if (missing.length) {
          await Promise.all(missing.map(async (lang) => {
            try {
              const [name, comment] = await Promise.all([translateName(r.name, lang), translateComment(r.comment, lang)]);
              trans[lang] = { name, comment };
              rowUpdated = true;
            } catch (err) {
              console.warn(`Review ${r.id} (${lang}): ${err.message}`); // tried again on the next request
            }
          }));
        }
        // A name fixed in nameOverrides replaces the one that was saved
        for (const lang of Object.keys(trans)) {
          const fixed = getOverrideName(r.name, lang);
          if (fixed && trans[lang].name !== fixed) {
            trans[lang].name = fixed;
            rowUpdated = true;
          }
        }
        if (rowUpdated) {
          await sql`UPDATE reviews SET translations = ${JSON.stringify(trans)}::jsonb WHERE id = ${r.id}`;
          r.translations = trans;
        }
      }
      return res.status(200).json(rows);
    }

    if (req.method === 'POST') {
      const { action, id, name, rating, comment, secret } = req.body || {};

      if (action) {
        if (!isAdminToken(secret) && !isAdminToken(req.headers.authorization)) {
          return res.status(401).json({ error: 'Unauthorized: Admin authentication required.' });
        }

        if (action === 'delete') {
          if (!id) return res.status(400).json({ error: 'Missing review ID' });
          await sql`DELETE FROM reviews WHERE id = ${id};`;
          return res.status(200).json({ success: true, message: 'Review deleted successfully' });
        }
        
        if (action === 'update') {
          if (!id) return res.status(400).json({ error: 'Missing review ID' });
          const score = parseInt(rating, 10);
          if (isNaN(score) || score < 1 || score > 5) return res.status(400).json({ error: 'Rating must be between 1 and 5' });
          if (!comment || !comment.trim()) return res.status(400).json({ error: 'Comment must not be empty' });
          
          await sql`
            UPDATE reviews 
            SET name = ${name || 'אנונימי'}, rating = ${score}, comment = ${comment.trim()}, translations = '{}'::jsonb 
            WHERE id = ${id};
          `;
          return res.status(200).json({ success: true, message: 'Review updated successfully' });
        }
      }

      const reviewerName = name && name.trim() ? name.trim() : 'אנונימי';
      const score = parseInt(rating, 10);
      const text = comment ? comment.trim() : '';

      if (isNaN(score) || score < 1 || score > 5) return res.status(400).json({ error: 'Rating must be between 1 and 5' });
      if (!text) return res.status(400).json({ error: 'Comment must not be empty' });

      await sql`
        INSERT INTO reviews (name, rating, comment, translations)
        VALUES (${reviewerName}, ${score}, ${text}, '{}'::jsonb);
      `;

      return res.status(200).json({ success: true });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('Reviews API error:', err);
    return res.status(500).json({ error: 'Internal Database Error', details: err.message });
  }
}
