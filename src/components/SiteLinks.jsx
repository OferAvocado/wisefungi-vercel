import { ABOUT_LABEL, GUIDES, LANGS, LANG_LABELS, MUSHROOM_IDS, aboutPath, guidePath, homePath, mushroomPath, nameOf, rememberLang, ui } from '../seo/site';
import { SUMMARY } from '../seo/about-site';

const row = { display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.4rem 1.1rem', maxWidth: '900px' };
const link = { color: '#d1d5db', fontSize: '0.9rem', textDecoration: 'none', padding: '0.25rem 0' };

// Plain links to every page of the site: search engines only follow <a href>.
export default function SiteLinks({ lang, showSummary }) {
  return (
    <nav aria-label={ui(lang).guides} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.6rem', padding: '0.75rem 1rem 0' }}>
      {showSummary && <p style={{ maxWidth: '720px', margin: '0 0 0.75rem', color: '#d1d5db', fontSize: '0.95rem', lineHeight: 1.7, textAlign: 'start' }}>{SUMMARY[lang]}</p>}
      <strong style={{ color: '#4ade80', fontSize: '1rem' }}>{ui(lang).guides}</strong>
      <div style={row}>
        {Object.entries(GUIDES).map(([slug, label]) => <a key={slug} style={link} href={guidePath(lang, slug)}>{label[lang]}</a>)}
      </div>
      <div style={row}>
        {MUSHROOM_IDS.map((id) => <a key={id} style={link} href={mushroomPath(lang, id)}>{nameOf(lang, id)}</a>)}
      </div>
      <div style={row}>
        <a style={link} href={aboutPath(lang)}>{ABOUT_LABEL[lang]}</a>
        {LANGS.map((l) => <a key={l} style={link} href={homePath(l)} hrefLang={l} lang={l} onClick={() => rememberLang(l)}>{LANG_LABELS[l]}</a>)}
      </div>
    </nav>
  );
}
