import { useEffect, useState } from 'react';
import Dialog from './Dialog';
import { adminCall } from './api';
import { LANG_NAMES, describe } from './words';

const when = (iso) => new Date(iso).toLocaleString('he-IL', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
const titleOf = ({ kind, lang, translated }) => (kind === 'design' ? 'עיצוב האתר' : `טקסט ב${LANG_NAMES[lang]}${translated ? ' ובתרגום לכל השפות' : ''}`);

export default function HistoryDialog({ names, onClose, onRestored }) {
  const [entries, setEntries] = useState(null);
  const [asking, setAsking] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    adminCall('history').then((r) => setEntries(r.history), (err) => setError(err.message));
  }, []);

  const restore = async (id) => {
    setBusy(true);
    setError('');
    try {
      await adminCall('restore', { id });
      await onRestored();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <Dialog title="היסטוריית שינויים" onClose={busy ? () => {} : onClose} wide>
      {error && <p className="wfa-error" role="alert">{error}</p>}
      {!entries && !error && <p className="wfa-hint">טוען…</p>}
      {entries?.length === 0 && <p className="wfa-hint">עוד אין שינויים. כל שמירה מעכשיו תופיע כאן, ואפשר יהיה לבטל אותה.</p>}
      <ol className="wfa-history">
        {entries?.map(({ id, created_at, summary }) => (
          <li key={id}>
            <div>
              <b>{titleOf(summary)}</b>
              <time dateTime={created_at}>{when(created_at)}</time>
              {summary.restored && <p>ביטול של השינוי מ־{when(summary.restored)}</p>}
              {summary.kind === 'text' && describe(summary, names).map((line) => <p key={line}>{line}</p>)}
            </div>
            {asking === id ? (
              <div className="wfa-confirm">
                <p>{summary.kind === 'design' ? 'העיצוב יחזור למה שהיה לפני השינוי הזה, גם אם שונה שוב אחריו.' : 'העמודים האלה יחזרו למה שהיה לפני השינוי הזה, גם אם שונו שוב אחריו.'}</p>
                <button type="button" className="wfa-btn primary" disabled={busy} onClick={() => restore(id)}>{busy ? 'מחזיר…' : 'כן, להחזיר'}</button>
                <button type="button" className="wfa-btn" disabled={busy} onClick={() => setAsking(null)}>לא</button>
              </div>
            ) : <button type="button" className="wfa-btn" disabled={busy} onClick={() => setAsking(id)}>ביטול השינוי</button>}
          </li>
        ))}
      </ol>
    </Dialog>
  );
}
