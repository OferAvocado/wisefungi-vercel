// Runs only for the site's root address and sends the visitor to a language.
// Addresses that already name a language (/fr, /he/mushrooms/reishi) are never
// changed, so shared links and search engines always get the page they asked for.
export const config = { matcher: '/' };

const LANGS = ['he', 'en', 'es', 'ru', 'ar', 'fr', 'de', 'pt', 'it'];

// The languages of the site that are spoken in each country, the main one first.
// Where there are several, the browser's language chooses between them.
// Countries that are not here follow the browser's language.
const COUNTRIES = {
  'he,ar,ru': 'IL', 'ar,he': 'PS',
  ar: 'EG SA YE JO IQ SY LY SD OM', 'ar,en': 'AE QA KW BH', 'ar,fr': 'MA DZ TN MR DJ KM TD', 'ar,fr,en': 'LB',
  fr: 'FR MC RE GP MQ GF YT NC PF SN CI ML BF NE TG BJ GN GA CG CD CF MG HT', 'fr,en': 'CM', 'fr,de': 'LU',
  de: 'DE AT LI', 'de,fr,it': 'CH',
  it: 'IT SM VA',
  pt: 'BR PT AO MZ CV GW ST',
  es: 'ES MX AR CO CL PE VE EC GT CU BO DO HN PY SV NI CR PA UY GQ', 'es,en': 'PR', 'es,fr': 'AD',
  ru: 'RU BY KZ KG',
  'en,es': 'US', 'en,fr': 'CA', en: 'GB IE AU NZ ZA NG GH KE UG ZM ZW JM TT BZ SG PH IN PK'
};
const BY_COUNTRY = Object.fromEntries(Object.entries(COUNTRIES).flatMap(([langs, codes]) => codes.split(' ').map((c) => [c, langs.split(',')])));

export function browserLangs(header) {
  return (header || '').split(',')
    .map((part) => { const [tag, q] = part.trim().split(/;\s*q=/); return { lang: tag.split('-')[0].toLowerCase().replace(/^iw$/, 'he'), q: q === undefined ? 1 : Number(q) || 0 }; })
    .filter((x) => x.q > 0 && LANGS.includes(x.lang))
    .sort((a, b) => b.q - a.q).map((x) => x.lang);
}

export function pickLang({ cookie, country, acceptLanguage }) {
  const chosen = /(?:^|;\s*)wf_lang=([a-z]{2})(?:;|$)/.exec(cookie || '')?.[1];
  if (LANGS.includes(chosen)) return chosen;
  // Browsers always send a language; crawlers usually don't.
  if (!acceptLanguage) return 'he';
  const browser = browserLangs(acceptLanguage);
  const local = BY_COUNTRY[country];
  if (local) return browser.find((l) => local.includes(l)) || local[0];
  return browser[0] || 'en';
}

export default function middleware(request) {
  const { headers, url } = request;
  const lang = pickLang({ cookie: headers.get('cookie'), country: headers.get('x-vercel-ip-country'), acceptLanguage: headers.get('accept-language') });
  const target = new URL(url);
  target.pathname = `/${lang}`;
  return new Response(null, { status: 307, headers: { Location: target.href, 'Cache-Control': 'private, no-store' } });
}
