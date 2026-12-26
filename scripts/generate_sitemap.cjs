const fs = require('fs');
const path = require('path');

const MUSHROOMS = ['lions_mane', 'reishi', 'cordyceps', 'chaga', 'turkey_tail', 'tremella'];
const VECTORS = ['cbd', 'thc', 'ashwagandha', 'matcha'];
const LANGUAGES = ['en', 'he', 'es', 'ru'];
const BASE_URL = 'https://wise-fungi.com';
const TABS = ['info', 'interactions'];

function generateSitemap() {
  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
`;

  // Add the base paths (Home, etc)
  for (const lang of LANGUAGES) {
    xml += `  <url>
    <loc>${BASE_URL}/${lang}</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>\n`;
  }

  // Add all Mushroom detail pages and sub-tab routes
  for (const mushroom of MUSHROOMS) {
    for (const lang of LANGUAGES) {
      const baseUrl = `${BASE_URL}/${lang}/mushrooms/${mushroom}`;
      xml += `  <url>
    <loc>${baseUrl}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>\n`;
      
      for (const altLang of LANGUAGES) {
        const altUrl = `${BASE_URL}/${altLang}/mushrooms/${mushroom}`;
        xml += `    <xhtml:link rel="alternate" hreflang="${altLang}" href="${altUrl}"/>\n`;
      }
      xml += `  </url>\n`;

      // Sub-tab routes (info, interactions)
      for (const tab of TABS) {
        const subUrl = `${BASE_URL}/${lang}/mushrooms/${mushroom}/${tab}`;
        xml += `  <url>
    <loc>${subUrl}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>\n`;
        for (const altLang of LANGUAGES) {
          const altUrl = `${BASE_URL}/${altLang}/mushrooms/${mushroom}/${tab}`;
          xml += `    <xhtml:link rel="alternate" hreflang="${altLang}" href="${altUrl}"/>\n`;
        }
        xml += `  </url>\n`;
      }
    }
  }

  // Add all Interaction pages
  for (const mushroom of MUSHROOMS) {
    for (const vector of VECTORS) {
      for (const lang of LANGUAGES) {
        const url = `${BASE_URL}/${lang}/interactions/${mushroom}/${vector}`;
        xml += `  <url>
    <loc>${url}</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>\n`;
        
        for (const altLang of LANGUAGES) {
          const altUrl = `${BASE_URL}/${altLang}/interactions/${mushroom}/${vector}`;
          xml += `    <xhtml:link rel="alternate" hreflang="${altLang}" href="${altUrl}"/>\n`;
        }
        
        xml += `  </url>\n`;
      }
    }
  }

  xml += `</urlset>`;

  const outputPath = path.join(__dirname, '..', 'public', 'sitemap.xml');
  fs.writeFileSync(outputPath, xml, 'utf-8');
  console.log(`Generated Sitemap at ${outputPath}`);
}

generateSitemap();
