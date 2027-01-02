import { useState } from 'react';
import Dialog from './Dialog';
import { adminCall } from './api';
import { missingName, toSave } from './draft';
import { LANG_NAMES, describe } from './words';

export default function SaveDialog({ lang, draft, names, onClose, onSaved }) {
  const [translate, setTranslate] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const changes = describe({
    ui: Object.keys(draft.ui), interactions: Object.keys(draft.interactions),
    mushrooms: Object.fromEntries(Object.entries(draft.mushrooms).map(([s, f]) => [s, Object.keys(f)]))
  }, names);
  const noName = missingName(draft);

  const save = async () => {
    setBusy(true);
    setError('');
    try {
      await adminCall('save_texts', { lang, translate, ...toSave(draft) });
      await onSaved();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <Dialog title="שמירה ופרסום באתר" onClose={busy ? () => {} : onClose}>
      <ul className="wfa-changes">{changes.map((c) => <li key={c}>{c}</li>)}</ul>
      <fieldset className="wfa-choice" disabled={busy}>
        <legend>באילו שפות לעדכן?</legend>
        <label><input type="radio" name="wfa-langs" checked={!translate} onChange={() => setTranslate(false)} />
          <span><b>רק ב{LANG_NAMES[lang]}</b>{lang === 'en' ? 'בערבית, צרפתית, גרמנית, פורטוגזית ואיטלקית הקטעים ששונו יופיעו באנגלית.' : 'בשאר השפות נשאר הטקסט הקיים.'}</span></label>
        <label><input type="radio" name="wfa-langs" checked={translate} onChange={() => setTranslate(true)} />
          <span><b>בכל תשע השפות, בתרגום אוטומטי</b>מתורגם רק מה ששונה. התרגום של Google, וכדאי לעבור עליו. גם שמות הפטריות ומילות החיפוש מתעדכנים: קודם לפי המילון של האתר, ומה שאין בו דרך Google.</span></label>
      </fieldset>
      {noName && <p className="wfa-error" role="alert">לפטרייה חייב להיות שם. צריך למלא אותו לפני השמירה.</p>}
      {error && <p className="wfa-error" role="alert">{error}</p>}
      <div className="wfa-actions">
        <button type="button" className="wfa-btn primary" onClick={save} disabled={busy || noName}>{busy ? (translate ? 'מתרגם ושומר…' : 'שומר…') : 'שמירה ופרסום'}</button>
        <button type="button" className="wfa-btn" onClick={onClose} disabled={busy}>חזרה לעריכה</button>
      </div>
    </Dialog>
  );
}
