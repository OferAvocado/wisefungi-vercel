import { useEffect, useRef, useState } from 'react';
import { BarChart2, Eye, History, LogOut, MoreHorizontal, Cookie, Palette, PenLine, Redo2, Undo2 } from 'lucide-react';
import './admin.css';
import Dialog from './Dialog';
import HistoryDialog from './HistoryDialog';
import SaveDialog from './SaveDialog';
import { countChanges } from './draft';

const countLabel = (n) => (n === 0 ? 'עוד אין שינויים' : n === 1 ? 'שינוי אחד לא נשמר' : `${n} שינויים לא נשמרו`);

// The bar at the top of the site in admin mode. While texts are edited it holds their save button.
export default function AdminBar({ lang, canEdit, editing, setEditing, draft, names, onSaved, onDesign, onTestCookies, onLogout }) {
  const [dialog, setDialog] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [message, setMessage] = useState('');
  const menu = useRef(null);
  const changes = countChanges(draft.value);

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(''), 6000);
    return () => clearTimeout(timer);
  }, [message]);
  useEffect(() => {
    if (!menuOpen) return;
    const close = (e) => { if (e.key === 'Escape' || (e.type === 'mousedown' && !menu.current?.contains(e.target))) setMenuOpen(false); };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', close);
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', close); };
  }, [menuOpen]);

  const finish = async (text) => {
    await onSaved();
    draft.reset();
    setEditing(false);
    setDialog(null);
    setMessage(text);
  };
  // A design, a restore or a logout would take the unsaved texts with it.
  const guard = (action) => (changes ? setMessage('קודם צריך לשמור את השינויים בטקסט, או לבטל אותם.') : action());

  return (
    <div className="wfa" dir="rtl" lang="he">
      <div className="wfa-bar" role="region" aria-label="מצב מנהל">
        {editing || changes > 0 ? (
          <>
            <span className="wfa-status" role="status"><b>{countLabel(changes)}</b></span>
            <button type="button" className="wfa-icon" aria-label="צעד אחורה" title="צעד אחורה" disabled={!draft.canUndo} onClick={draft.undo}><Redo2 size={18} /></button>
            <button type="button" className="wfa-icon" aria-label="צעד קדימה" title="צעד קדימה" disabled={!draft.canRedo} onClick={draft.redo}><Undo2 size={18} /></button>
            <button type="button" className="wfa-btn" aria-label={editing ? 'תצוגה מקדימה' : 'חזרה לעריכה'} onClick={() => setEditing(!editing)}>
              {editing ? <Eye size={17} /> : <PenLine size={17} />}<span className="wfa-wide">{editing ? 'תצוגה מקדימה' : 'חזרה לעריכה'}</span>
            </button>
            <button type="button" className="wfa-btn" onClick={() => (changes ? setDialog('discard') : setEditing(false))}>ביטול</button>
            <button type="button" className="wfa-btn primary" disabled={!changes} onClick={() => setDialog('save')}>שמירה</button>
          </>
        ) : (
          <>
            <span className="wfa-status wfa-wide">מצב מנהל</span>
            <button type="button" className="wfa-tab" onClick={() => (canEdit ? setEditing(true) : setMessage('טקסט עורכים בעברית, באנגלית, בספרדית או ברוסית. צריך להחליף שפה בתפריט השפות.'))}><PenLine size={18} /> עריכת טקסט</button>
            <button type="button" className="wfa-tab" onClick={() => guard(onDesign)}><Palette size={18} /> עיצוב</button>
            <button type="button" className="wfa-tab" onClick={() => guard(() => setDialog('history'))}><History size={18} /> היסטוריה</button>
            <a className="wfa-tab" href="/admin/analytics"><BarChart2 size={18} /> אנליטיקס</a>
            <div className="wfa-more" ref={menu}>
              <button type="button" className="wfa-tab" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><MoreHorizontal size={18} /> עוד</button>
              {menuOpen && (
                <div className="wfa-menu">
                  <button type="button" onClick={() => { setMenuOpen(false); onTestCookies(); }}><Cookie size={17} /> בדיקת הודעת העוגיות</button>
                  <button type="button" onClick={onLogout}><LogOut size={17} /> התנתקות</button>
                </div>
              )}
            </div>
          </>
        )}
      </div>
      {message && <div className="wfa-toast" role="status">{message}</div>}
      {dialog === 'save' && <SaveDialog lang={lang} draft={draft.value} names={names} onClose={() => setDialog(null)} onSaved={() => finish('השינויים נשמרו ומופיעים באתר.')} />}
      {dialog === 'history' && <HistoryDialog names={names} onClose={() => setDialog(null)} onRestored={() => finish('השינוי בוטל, והאתר עודכן.')} />}
      {dialog === 'discard' && (
        <Dialog title="לבטל את כל השינויים?" onClose={() => setDialog(null)}>
          <p>{countLabel(changes)}. אחרי הביטול אי אפשר לשחזר אותם.</p>
          <div className="wfa-actions">
            <button type="button" className="wfa-btn wfa-danger" onClick={() => { draft.reset(); setEditing(false); setDialog(null); }}>לבטל את השינויים</button>
            <button type="button" className="wfa-btn" onClick={() => setDialog(null)}>להמשיך לערוך</button>
          </div>
        </Dialog>
      )}
    </div>
  );
}
