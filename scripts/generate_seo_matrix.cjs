const fs = require('fs');
const path = require('path');

const MUSHROOMS = [
  { id: 'lions-mane', en: "Lion's Mane", he: "רעמת האריה / הריסיום", es: "Melena de León", ru: "Ежовик гребенчатый" },
  { id: 'reishi', en: "Reishi", he: "ריישי / גנודרמה", es: "Reishi", ru: "Рейши" },
  { id: 'cordyceps', en: "Cordyceps", he: "קורדיספס", es: "Cordyceps", ru: "Кордицепс" },
  { id: 'chaga', en: "Chaga", he: "צ'אגה", es: "Chaga", ru: "Чага" },
  { id: 'turkey-tail', en: "Turkey Tail", he: "זנב תרנגול / טרמטס", es: "Cola de Pavo", ru: "Траметес разноцветный" },
  { id: 'tremella', en: "Tremella", he: "טרמלה / פטריית השלג", es: "Tremella", ru: "Тремелла" }
];

const VECTORS = [
  { id: 'cbd', en: "CBD", he: "CBD", es: "CBD", ru: "CBD" },
  { id: 'thc', en: "THC", he: "THC", es: "THC", ru: "THC" },
  { id: 'ashwagandha', en: "Ashwagandha", he: "אשווגנדה", es: "Ashwagandha", ru: "Ашваганда" },
  { id: 'matcha', en: "Matcha", he: "מאצ'ה", es: "Matcha", ru: "Матча" }
];

const LANGUAGES = ['en', 'he', 'es', 'ru'];

function generateSEO() {
  const matrix = {};

  for (const lang of LANGUAGES) {
    matrix[lang] = {};
    for (const mushroom of MUSHROOMS) {
      matrix[lang][mushroom.id] = {};
      for (const vector of VECTORS) {
        const mName = mushroom[lang];
        const vName = vector[lang];
        
        let title, description, schemaName, schemaDesc;

        if (lang === 'en') {
          title = `${mName} with ${vName}: Synergistic Effects for Health`;
          description = `Discover the powerful synergy of ${mName} and ${vName}. Learn how this combination boosts health, supports deep sleep, and provides natural energy.`;
          schemaName = `${mName} with ${vName} Synergy Effects`;
          schemaDesc = `Scientific analysis of the interaction between ${mName} and ${vName} for cognitive and physical health.`;
        } else if (lang === 'he') {
          title = `השפעות ושילוב ${mName} עם ${vName} לבריאות מיטבית`;
          description = `גלו את הסינרגיה המדעית של פטריית ${mName} ו-${vName}. למדו כיצד השילוב מחזק בריאות, תומך בשינה עמוקה ומסייע בהקלה בדלקות.`;
          schemaName = `השפעות ושילוב ${mName} עם ${vName}`;
          schemaDesc = `ניתוח מדעי של האינטראקציה בין פטריית המרפא ${mName} לבין ${vName} לחיזוק בריאותי והגנה.`;
        } else if (lang === 'es') {
          title = `${mName} con ${vName}: Efectos Sinérgicos para la Salud`;
          description = `Descubre la poderosa sinergia de ${mName} y ${vName}. Aprende cómo esta combinación aumenta la salud y proporciona energía natural.`;
          schemaName = `Efectos de Sinergia de ${mName} con ${vName}`;
          schemaDesc = `Análisis científico de la interacción entre ${mName} y ${vName} para la salud cognitiva y física.`;
        } else if (lang === 'ru') {
          title = `${mName} с ${vName}: синергетический эффект для здоровья`;
          description = `Откройте для себя мощную синергию сочетания ${mName} и ${vName}. Узнайте, как это сочетание поддерживает здоровье, улучшает сон и дает естественную энергию.`;
          schemaName = `Эффект синергии ${mName} с ${vName}`;
          schemaDesc = `Научный анализ взаимодействия между лекарственным грибом ${mName} и ${vName} для улучшения когнитивного и физического здоровья.`;
        }

        matrix[lang][mushroom.id][vector.id] = {
          title,
          description,
          schema: {
            "@context": "https://schema.org",
            "@type": "MedicalWebPage",
            "name": schemaName,
            "description": schemaDesc,
            "inLanguage": lang,
            "about": [
              { "@type": "MedicalEntity", "name": mName },
              { "@type": "MedicalEntity", "name": vName }
            ]
          }
        };
      }
    }
  }

  const outputPath = path.join(__dirname, '..', 'public', 'seo_matrix.json');
  fs.writeFileSync(outputPath, JSON.stringify(matrix, null, 2), 'utf-8');
  console.log(`Generated SEO matrix at ${outputPath}`);
}

generateSEO();
