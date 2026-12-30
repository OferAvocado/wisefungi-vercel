// What each mushroom page lists, in the same order in every language.
// The words are in the language files next to this one.
// The second value of a condition is what it is based on: h = tested in people,
// l = tested in the lab or in animals, t = theoretical, not tested yet.
export default {
  reishi: {
    benefits: ['calm', 'sleepTrad', 'immune', 'tired', 'antiox'],
    conditions: [['stress', 'h'], ['sleep', 'l'], ['tired', 'h'], ['lowMood', 'h'], ['fibroTired', 'h'], ['urinary', 'h'], ['cancerTired', 'h'], ['cancerWith', 'h'], ['inflammation', 'l'], ['asthmaAllergy', 'l'], ['crohn', 'l'], ['colitis', 'l'], ['gout', 'l'], ['anemia', 'l'], ['diabetes1', 'l'], ['ptsd', 't'], ['migraine', 't'], ['endometriosis', 't'], ['menopause', 't'], ['uti', 't']],
    contraindications: ['blood', 'surgery', 'diabetes', 'pressure', 'alcohol', 'sensitivity'],
    doctor: ['liver', 'immuno', 'marker', 'pregnancy', 'children']
  },
  lions_mane: {
    benefits: ['memory', 'fog', 'mood', 'ngf', 'gutLab'],
    conditions: [['memory', 'h'], ['decline', 'h'], ['fog', 'h'], ['focus', 'h'], ['lowMood', 'h'], ['stress', 'h'], ['alzheimer', 'h'], ['ibsBlend', 'h'], ['dementia', 'l'], ['ms', 'l'], ['neuropathy', 'l'], ['leaky', 'l'], ['crohn', 'l'], ['colitis', 'l'], ['cancerNot', 'l'], ['fibroFog', 't'], ['adhd', 't'], ['ptsd', 't'], ['migraine', 't'], ['parkinson', 't'], ['autoimmune', 't'], ['psoriasis', 't'], ['scleroderma', 't'], ['celiac', 't']],
    contraindications: ['allergy', 'blood', 'diabetes', 'surgery', 'sensitivity'],
    doctor: ['psych', 'mental', 'immuno', 'pregnancy', 'children']
  },
  cordyceps: {
    benefits: ['energy', 'endurance', 'immune', 'lungKidneyLab', 'antiox'],
    conditions: [['sport', 'h'], ['sexual', 'h'], ['energy', 'l'], ['fatigue', 'l'], ['breathing', 'l'], ['anemia', 'l'], ['pressure', 'l'], ['cholesterol', 'l'], ['diabetes2', 'l'], ['heart', 'l'], ['kidney', 'l'], ['gout', 'l'], ['obesity', 'l'], ['fibroEnergy', 't'], ['pcos', 't']],
    contraindications: ['blood', 'maoi', 'myeloid', 'autoimmune', 'diabetes', 'surgery', 'sensitivity'],
    doctor: ['antidepressants', 'heart', 'kidneyAdvanced', 'immuno', 'pregnancy', 'children']
  },
  chaga: {
    benefits: ['tea', 'antiox', 'antiInflammatory', 'immuneLab'],
    conditions: [['inflammation', 'l'], ['oxidative', 'l'], ['aging', 'l'], ['infections', 'l'], ['cholesterol', 'l'], ['fattyLiver', 'l'], ['autoimmune', 'l'], ['arthritis', 'l'], ['allergies', 'l'], ['recovery', 't']],
    contraindications: ['kidney', 'long', 'vitaminC', 'blood', 'diabetes', 'surgery', 'sensitivity'],
    doctor: ['immuno', 'pregnancy', 'children']
  },
  turkey_tail: {
    benefits: ['immune', 'gutBalance', 'oncology', 'antiox'],
    conditions: [['weakImmunity', 'h'], ['cancerWith', 'h'], ['hpv', 'h'], ['winter', 'l'], ['crohn', 'l'], ['colitis', 'l'], ['candida', 'l'], ['ibs', 't'], ['leaky', 't'], ['celiac', 't'], ['parkinson', 't'], ['uti', 't']],
    contraindications: ['surgery', 'sensitivity'],
    doctor: ['oncologist', 'autoimmune', 'immuno', 'stool', 'pregnancy', 'children']
  },
  tremella: {
    benefits: ['skinCream', 'memoryEarly', 'food', 'collagen', 'antiox', 'immuneLab'],
    conditions: [['mildMemory', 'h'], ['sugar', 'h'], ['drySkin', 'l'], ['wrinkles', 'l'], ['elasticity', 'l'], ['dull', 'l'], ['eczema', 'l'], ['psoriasis', 't'], ['scleroderma', 't'], ['joints', 't'], ['connective', 't'], ['fascia', 't'], ['hair', 't'], ['vision', 't']],
    contraindications: ['surgery', 'sensitivity'],
    doctor: ['diabetes', 'blood', 'immuno', 'skin', 'pregnancy', 'children']
  }
};
