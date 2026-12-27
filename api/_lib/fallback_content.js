// Text shown when a mushroom's details are completely empty in the database.
// Content saved from the admin panel always takes precedence over it.
// Keep the wording in line with the Hebrew text, which is the source.
const fallbackDetails = {
  en: {
    reishi: {
      about: [
        "Reishi (Ganoderma lucidum), known as the 'Queen of Mushrooms' and the 'Mushroom of Immortality', has been used in traditional Chinese medicine for over 2,000 years.",
        'It is known for its deeply calming properties, for strengthening the immune system and for supporting quality sleep.',
        'Contains triterpenes and beta-glucans that act on the autonomic nervous system and the immune system.',
        'Considered the most classic adaptogen in traditional medicine.'
      ].join('\n'),
      benefits: [
        'Improving sleep quality',
        'Reducing stress and anxiety',
        'Strengthening and regulating the immune system',
        'Deep relaxation of the nervous system',
        'Balancing blood pressure',
        'Cholesterol reduction',
        'Support for liver health',
        'A strong antioxidant',
        'Complementary oncology support'
      ],
      conditions: [
        'Insomnia and sleep problems',
        'Anxiety and chronic stress',
        'Depression',
        'PTSD and trauma',
        'Asthma and allergies',
        'Endometriosis',
        'Anemia',
        'Arthritis',
        'Chronic inflammation',
        'Urinary tract infections',
        'Hepatitis (liver inflammation)',
        'Gout',
        'Obesity',
        'Hypertension',
        'High cholesterol',
        'Migraines',
        'Fatty liver',
        'Autoimmune diseases',
        'Cardiovascular diseases',
        'Type 1 and type 2 diabetes',
        'Cancer (complementary support)',
        'Fibromyalgia',
        'Psoriasis',
        'Scleroderma',
        'Celiac disease',
        "Crohn's disease",
        'Ulcerative colitis',
        'Vasculitis',
        'Menopause'
      ],
      usage: 'Can be consumed as a liquid extract or capsules.\nIt is recommended to take it in the evening, about an hour before bedtime, and not to eat for about an hour or two afterwards.',
      dosage: 'In capsules: 500–1500 mg per day.\nIn extract: 1–3 ml per day.\n*The dosage is general and must be customized according to how the body reacts to the mushroom.',
      contraindications: [
        'Blood thinners (warfarin, aspirin) — reishi thins the blood and the risk of bleeding increases.',
        'Before surgery — stop two weeks in advance.',
        'Diabetes medications — may lower blood sugar and cause hypoglycemia.',
        'Blood pressure medications — cumulative effect that lowers blood pressure.',
        'Known sensitivity to mushrooms.'
      ],
      doctor_consultation: [
        'Existing liver disease.',
        'Use of immunosuppressive drugs (after a transplant).',
        'Pregnancy, breastfeeding or planning a pregnancy.',
        'Children under the age of 18.'
      ]
    }
  }
};

const isEmpty = (value) =>
  Array.isArray(value) ? value.length === 0 : !String(value ?? '').trim();

// Fills in the details only when every text field is empty, so that clearing
// a single field in the admin panel still works.
export function withFallbackDetails(lang, slug, details) {
  const fallback = fallbackDetails[lang]?.[slug];
  if (!fallback) return details;
  const wiped = Object.keys(fallback).every((field) => isEmpty(details[field]));
  return wiped ? { ...details, ...fallback } : details;
}
