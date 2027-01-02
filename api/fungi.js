import { sql } from '@vercel/postgres';
import { isAdminToken } from './_lib/auth.js';
import { loadFungi } from './_lib/load_fungi.js';

export default async function handler(req, res) {
  // Use manual URL parsing for maximum compatibility across environments
  const fullUrl = new URL(req.url, `http://${req.headers.host}`);
  const action = fullUrl.searchParams.get('action') || (req.body ? req.body.action : null);
  const secret = fullUrl.searchParams.get('secret') || req.headers.authorization;

  if (action && req.method !== 'OPTIONS') {
    if (!isAdminToken(secret)) {
      return res.status(401).json({ error: 'Unauthorized: Admin authentication required.' });
    }
    if (action === 'migrate_v2') {
      try {
        await sql`ALTER TABLE fungi_translations ADD COLUMN IF NOT EXISTS contraindications_override JSONB;`;
        await sql`ALTER TABLE fungi_translations ADD COLUMN IF NOT EXISTS doctor_consultations_override TEXT;`;
        return res.status(200).json({ success: true, message: 'Schema migrated successfully' });
      } catch (err) { return res.status(500).json({ error: err.message }); }
    }
  }

  // --- STANDARD SETUP (Only reach here if no action taken) ---
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Expect standard ISO lang code or fallback to 'he'
  const requestedLang = req.query.lang || 'he';
  const restoreSecret = req.query.restoreSecret;

  if (req.query.restore === 'true' && isAdminToken(restoreSecret)) {
    try {
      // 1. Reset Global UI (Design/Theme)
      await sql`DELETE FROM ui_translations WHERE lang = 'all' OR key IN ('globalTheme', 'customStyles');`;
      
      // 2. Restore core fungi metadata (featured images)
      const updates = [
        { slug: 'reishi', img: '/assets/reishi.png', name: 'ריישי (Reishi)', tagline: 'Ganoderma lucidum - פטריית האלמוות' },
        { slug: 'lions_mane', img: '/assets/lions_mane.png', name: "רעמת האריה (Lion's Mane)", tagline: 'Hericium erinaceus - מזון למוח' },
        { slug: 'cordyceps', img: '/assets/cordyceps.png', name: 'קורדיספס (Cordyceps)', tagline: 'Cordyceps militaris - פטריית האנרגיה' },
        { slug: 'chaga', img: '/assets/chaga.png', name: "צ'אגה (Chaga)", tagline: 'Inonotus obliquus - הזהב השחור' },
        { slug: 'turkey_tail', img: '/assets/turkey_tail.png', name: 'זנב התרנגול (Turkey Tail)', tagline: 'Trametes versicolor - מגן המערכת' },
        { slug: 'tremella', img: '/assets/tremella.png', name: 'טרמלה (Tremella)', tagline: 'Tremella fuciformis - פטריית היופי' }
      ];

      for (const update of updates) {
        await sql`UPDATE fungi SET featured_image = ${update.img} WHERE slug = ${update.slug};`;
        await sql`UPDATE fungi_translations SET name = ${update.name}, tagline = ${update.tagline} WHERE fungi_id = (SELECT id FROM fungi WHERE slug = ${update.slug}) AND language_code = 'he';`;
      }

      return res.status(200).json({ success: true, message: 'Emergency restoration triggered successfully.' });
    } catch (e) {
      return res.status(500).json({ error: 'Restoration failed', details: e.message });
    }
  }

  try {
    // The build reads the database text and adds the text that lives in code itself.
    res.status(200).json(await loadFungi(requestedLang, { fromDb: req.query.source === 'db' }));
  } catch (error) {
    console.error('API Error:', error);
    res.status(500).json({ error: 'Internal Database Error', details: error.message });
  }
}
