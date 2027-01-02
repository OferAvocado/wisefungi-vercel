import { AutoTextarea, ListField, RichTextEditor, WordsField } from './fields';
import { MARKS } from './marks';

const Section = ({ title, hint, children }) => (
  <section className="wfa-section">
    <h2 className="wfa-section-title">{title}</h2>
    {hint && <p className="wfa-hint">{hint}</p>}
    {children}
  </section>
);

export function NameEditor({ name, latin, set }) {
  return (
    <div className="wfa-names">
      <label>שם הפטרייה<AutoTextarea className="wfa-name" value={name} onChange={(v) => set('name', v.replace(/\n/g, ''))} /></label>
      <label>השם המדעי (משותף לכל השפות)<input className="wfa-input" dir="ltr" value={latin} onChange={(e) => set('scientific_name', e.target.value)} /></label>
    </div>
  );
}

// `get(field)` is the text with the changes that were not saved yet.
export default function MushroomEditor({ lang, labels, get, set }) {
  const marks = MARKS[lang];
  const list = (field, title, addLabel, hint) => (
    <Section title={title} hint={hint}>
      <ListField label={title} items={get(field)} onChange={(v) => set(field, v)} addLabel={addLabel} />
    </Section>
  );
  const rich = (field, title) => (
    <Section title={title}><RichTextEditor label={title} value={get(field)} onChange={(v) => set(field, v)} /></Section>
  );
  return (
    <div className="wfa-editor">
      {rich('about', labels('about'))}
      {list('benefits', labels('benefits'), 'הוספת יתרון')}
      <Section title={labels('conditions')} hint="ליד כל מצב בוחרים על מה הוא מבוסס. בעמוד הם מקובצים לפי זה.">
        <ListField
          label={labels('conditions')} items={get('conditions')} onChange={(v) => set('conditions', v)} addLabel="הוספת מצב" blank={` · ${marks.t}`}
          renderLine={(item, change, input) => {
            const [name, mark = ''] = item.split(' · ');
            const join = (n, m) => change(m ? `${n} · ${m}` : n);
            return (
              <div className="wfa-condition">
                <AutoTextarea value={name} onChange={(v) => join(v.replace(/ · /g, ' '), mark)} {...input} />
                <select className="wfa-input" aria-label="על מה זה מבוסס" value={mark} onChange={(e) => join(name, e.target.value)}>
                  <option value="">בלי ציון</option>
                  {[...new Set([...Object.values(marks), ...(mark ? [mark] : [])])].map((m) => <option key={m}>{m}</option>)}
                </select>
              </div>
            );
          }}
        />
      </Section>
      <div className="wfa-two">
        {rich('usage', labels('how_to_use'))}
        {rich('dosage', labels('dosage'))}
      </div>
      {list('doctor_consultation', labels('doctor_consultation'), 'הוספת שורה')}
      {list('contraindications', labels('contraindications'), 'הוספת שורה')}
      <Section title="מילות חיפוש" hint="לא מוצגות בעמוד. מי שמחפש אחת מהן באתר מוצא את הפטרייה הזו.">
        <WordsField label="מילת חיפוש חדשה" words={get('keywords')} onChange={(v) => set('keywords', v)} />
      </Section>
    </div>
  );
}
