// Reads the mushroom pages of one language the way /api/fungi serves them.
// Used by /api/fungi and /api/admin.
import { sql } from '@vercel/postgres';
import { correctName, correctSubtitle, correctConditions, correctAbout, correctBenefits, correctDosage } from './corrections.js';
import { withFallbackDetails } from './fallback_content.js';
import { isOverlay, translateFungi } from './i18n/index.js';
import { applyPages } from './pages/index.js';
import { withKeywords } from './keywords.js';
import { PICTURES } from './pictures.js';
import { addMushrooms } from './added/index.js';
import { applySavedTranslations } from './saved_translations.js';

// `fromDb`: only the text of the database, without the text that lives in code.
export async function loadFungi(requestedLang, { fromDb = false } = {}) {
  const lang = isOverlay(requestedLang) ? 'en' : requestedLang;
  // Single powerful aggregated query hitting the normalized new Vercel DB Architecture
  const { rows } = await sql`
    SELECT 
      f.id,
      f.slug,
      f.scientific_name,
      f.featured_image,
      ft.name,
      ft.tagline,
      ft.about_this_mushroom AS about,
      ft.how_to_use AS usage,
      ft.recommended_dosage AS dosage,
      ft.search_keywords,
      ft.search_aliases,
      
      COALESCE(
        ft.conditions_override,
        (
          SELECT json_agg(ct.label)::jsonb 
          FROM fungi_conditions fc
          JOIN conditions c ON fc.condition_id = c.id
          JOIN condition_translations ct ON c.id = ct.condition_id AND ct.language_code = ${lang}
          WHERE fc.fungi_id = f.id AND c.status = 'active'
        )
      ) AS conditions,
      
      COALESCE(
        ft.benefits_override,
        (
          SELECT json_agg(bt.label)::jsonb 
          FROM fungi_benefits fb
          JOIN benefits b ON fb.benefit_id = b.id
          JOIN benefit_translations bt ON b.id = bt.benefit_id AND bt.language_code = ${lang}
          WHERE fb.fungi_id = f.id AND b.status = 'active'
        )
      ) AS benefits,

      COALESCE(
        ft.contraindications_override,
        (
          SELECT json_agg(cnt.label)::jsonb 
          FROM fungi_contraindications fcon
          JOIN contraindications con ON fcon.contraindication_id = con.id
          JOIN contraindication_translations cnt ON con.id = cnt.contraindication_id AND cnt.language_code = ${lang}
          WHERE fcon.fungi_id = f.id AND con.status = 'active'
        )
      ) AS contraindications,

      COALESCE(
        ft.doctor_consultations_override,
        (
          SELECT json_agg(dct.label)::jsonb 
          FROM fungi_doctor_consult_flags fdc
          JOIN doctor_consult_flags dc ON fdc.doctor_consult_flag_id = dc.id
          JOIN doctor_consult_flag_translations dct ON dc.id = dct.doctor_consult_flag_id AND dct.language_code = ${lang}
          WHERE fdc.fungi_id = f.id AND dc.status = 'active'
        )
      ) AS doctor_consultations

    FROM fungi f
    JOIN fungi_translations ft ON f.id = ft.fungi_id
    WHERE f.status != 'archived' AND ft.language_code = ${lang}
    ORDER BY f.sort_order ASC;
  `;

  // Map the database rows to the exact structure the React UI expects (1-to-1 parity)
  let mushroomsObj = {};
  rows.forEach(row => {
    let docCons = row.doctor_consultations || [];
    // Handle cases where it might be a JSON string from the override
    if (typeof docCons === 'string') {
      try { docCons = JSON.parse(docCons); } catch(e) { docCons = [docCons]; }
    }
    
    const pictures = PICTURES[row.slug.replace('-', '_')];

    mushroomsObj[row.slug] = {
      id: row.slug,
      name: correctName(lang, row.name),
      subtitle: correctSubtitle(lang, row.tagline) || row.scientific_name,
      scientific_name: row.scientific_name,
      image: pictures?.card || row.featured_image,
      keywords: row.search_keywords || [],
      detailed_data: withFallbackDetails(lang, row.slug, {
        about: correctAbout(lang, row.about),
        benefits: correctBenefits(row.slug, row.benefits) || [],
        conditions: correctConditions(lang, row.conditions) || [],
        usage: row.usage,
        dosage: correctDosage(row.dosage),
        contraindications: row.contraindications || [],
        doctor_consultation: docCons,
        detail_image: pictures?.page || row.featured_image
      })
    };
  });

  const shown = isOverlay(requestedLang) ? translateFungi(requestedLang, mushroomsObj) : mushroomsObj;
  if (fromDb) return shown;
  const pages = withKeywords(requestedLang, addMushrooms(requestedLang, applyPages(requestedLang, shown, mushroomsObj, lang), mushroomsObj), lang);
  if (!isOverlay(requestedLang)) return pages;
  const { rows: saved } = await sql`SELECT key, value FROM ui_translations WHERE LEFT(key, 6) = ${`tr_${requestedLang}_`};`;
  return applySavedTranslations(
    requestedLang, pages, withKeywords('en', addMushrooms('en', applyPages('en', mushroomsObj))), Object.fromEntries(saved.map((r) => [r.key, r.value]))
  );
}
