import { useState } from 'react';
import { ChevronDown, Plus, Search, Trash2 } from 'lucide-react';
import { AutoTextarea } from './fields';

const CATEGORIES = [
  ['do_not_combine', 'אין לשלב, סיכון גבוה', '#f87171'],
  ['use_caution', 'צריך זהירות', '#facc15'],
  ['potential_synergy', 'שילוב מועיל', '#4ade80'],
  ['insufficient', 'אין מספיק מחקר', '#cbd5e1']
];
const EVIDENCE = [['clinical', 'ראיות קליניות'], ['limited', 'מחקר מוגבל'], ['theoretical', 'תיאורטי']];

const wordsOf = (v, lang) => (typeof v === 'string' ? v : v?.[lang] || '');
const shownName = (item, lang) => wordsOf(item.name, lang) || wordsOf(item.name, 'en') || wordsOf(item.name, 'he');

export default function InteractionsEditor({ lang, data, onChange }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(null);
  const q = query.trim().toLowerCase();
  const matches = (item) => !q || JSON.stringify([item.name, item.why]).toLowerCase().includes(q);

  const items = (c) => data[c] || [];
  const update = (c, i, change) => onChange({ ...data, [c]: items(c).map((x, at) => (at === i ? { ...x, ...change } : x)) });
  const words = (item, field, text) => ({ [field]: { ...(typeof item[field] === 'string' ? { [lang]: item[field] } : item[field]), [lang]: text } });
  const remove = (c, i) => { onChange({ ...data, [c]: items(c).filter((_, at) => at !== i) }); setOpen(null); };
  const move = (from, i, to) => {
    onChange({ ...data, [from]: items(from).filter((_, at) => at !== i), [to]: [...items(to), items(from)[i]] });
    setOpen(`${to} ${items(to).length}`);
  };
  const add = (c) => {
    onChange({ ...data, [c]: [...items(c), { name: { [lang]: '' }, why: { [lang]: '' }, evidence: 'theoretical' }] });
    setQuery('');
    setOpen(`${c} ${items(c).length}`);
  };

  return (
    <div className="wfa-editor wfa-interactions">
      <label className="wfa-search">
        <Search size={18} />
        <input className="wfa-input" aria-label="חיפוש תרופה או חומר" placeholder="חיפוש תרופה או חומר" value={query} onChange={(e) => { setQuery(e.target.value); setOpen(null); }} />
      </label>
      {CATEGORIES.map(([c, title, color]) => (
        <section className="wfa-section" key={c} style={{ '--wfa-mark': color }}>
          <h2 className="wfa-section-title"><span className="wfa-dot" /> {title} <span className="wfa-count">{items(c).length}</span></h2>
          {items(c).map((item, i) => {
            const id = `${c} ${i}`;
            if (!matches(item)) return null;
            const isOpen = open === id;
            return (
              <div className="wfa-item" key={id}>
                <button type="button" className="wfa-item-head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : id)}>
                  <span>{shownName(item, lang) || 'אינטראקציה חדשה'}</span>
                  <ChevronDown size={18} />
                </button>
                {isOpen && (
                  <div className="wfa-item-body">
                    <label>שם התרופה או החומר
                      <AutoTextarea autoFocus value={wordsOf(item.name, lang)} placeholder={shownName(item, lang)} onChange={(v) => update(c, i, words(item, 'name', v))} />
                    </label>
                    <label>הסבר
                      <AutoTextarea value={wordsOf(item.why, lang)} onChange={(v) => update(c, i, words(item, 'why', v))} />
                    </label>
                    <div className="wfa-two">
                      <label>קבוצה
                        <select className="wfa-input" value={c} onChange={(e) => move(c, i, e.target.value)}>
                          {CATEGORIES.map(([k, name]) => <option key={k} value={k}>{name}</option>)}
                        </select>
                      </label>
                      <label>רמת הראיות
                        <select className="wfa-input" value={item.evidence || ''} onChange={(e) => update(c, i, { evidence: e.target.value })}>
                          {!item.evidence && <option value="">לא צוין</option>}
                          {EVIDENCE.map(([k, name]) => <option key={k} value={k}>{name}</option>)}
                        </select>
                      </label>
                    </div>
                    <button type="button" className="wfa-btn wfa-danger" onClick={() => remove(c, i)}><Trash2 size={16} /> מחיקה מכל השפות</button>
                  </div>
                )}
              </div>
            );
          })}
          {!q && <button type="button" className="wfa-add" onClick={() => add(c)}><Plus size={16} /> הוספת אינטראקציה</button>}
        </section>
      ))}
    </div>
  );
}
