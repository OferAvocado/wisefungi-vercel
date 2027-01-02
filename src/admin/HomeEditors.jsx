import { AutoTextarea } from './fields';

export function HeroEditor({ get, set }) {
  return (
    <div className="wfa-editor wfa-hero">
      <label>כותרת ראשית<AutoTextarea className="wfa-hero-title" value={get('hero_title')} onChange={(v) => set('hero_title', v)} /></label>
      <label>כותרת משנה<AutoTextarea value={get('hero_subtitle')} onChange={(v) => set('hero_subtitle', v)} /></label>
      <label>הטקסט בתוך שורת החיפוש<input className="wfa-input" value={get('search_placeholder')} onChange={(e) => set('search_placeholder', e.target.value)} /></label>
    </div>
  );
}

// The subtitle is saved as "first line<br />second line".
export function CardEditor({ mushroom, set }) {
  const [first, ...rest] = String(mushroom.subtitle || '').split(/<br\s*\/?>/i);
  const second = rest.join(' ');
  const join = (a, b) => set('subtitle', b ? `${a}<br />${b}` : a);
  const oneLine = (v) => v.replace(/\n/g, ' ');
  return (
    <div className="wfa-card">
      <label>שם<AutoTextarea className="wfa-card-name" value={mushroom.name || ''} onChange={(v) => set('name', oneLine(v))} /></label>
      <label>שורה ראשונה<AutoTextarea value={first} onChange={(v) => join(oneLine(v), second)} /></label>
      <label>שורה שנייה<AutoTextarea value={second} onChange={(v) => join(first, oneLine(v))} /></label>
    </div>
  );
}
