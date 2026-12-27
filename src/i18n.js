import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import translationEN from './locales/en.json';
import translationHE from './locales/he.json';
import translationRU from './locales/ru.json';
import translationES from './locales/es.json';
import translationAR from './locales/ar.json';
import translationFR from './locales/fr.json';
import translationDE from './locales/de.json';
import translationPT from './locales/pt.json';
import translationIT from './locales/it.json';
import { LANGS } from './seo/site';
import termsData from './locales/terms.json';

const translations = {
  en: translationEN, he: translationHE, ru: translationRU, es: translationES,
  ar: translationAR, fr: translationFR, de: translationDE, pt: translationPT, it: translationIT
};
const resources = Object.fromEntries(
  Object.entries(translations).map(([lang, text]) => [lang, { translation: { ...text, terms: termsData[lang] || {} } }])
);

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    supportedLngs: LANGS,
    nonExplicitSupportedLngs: true,
    load: 'languageOnly',
    detection: {
      order: ['path', 'navigator', 'htmlTag', 'subdomain'],
      caches: ['localStorage', 'cookie']
    },
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
