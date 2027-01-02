import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Monitor, MousePointerClick, Navigation, Redo2, RotateCcw, Smartphone, Undo2, X } from 'lucide-react';
import './admin.css';
import Dialog from './Dialog';
import { adminCall } from './api';
import { useUndo } from './useUndo';
import { PREVIEW_MESSAGE, PREVIEW_NAME, PREVIEW_READY, PROPS, TARGETS, cleanDesign, selectorOf } from '../design';
import { MUSHROOM_IDS, homePath, mushroomPath } from '../seo/site';

const TEXT = ['color', 'fontSize', 'weight', 'align', 'lineHeight', 'spaceAbove', 'spaceBelow', 'opacity'];
const BOX = ['background', 'borderColor', 'borderWidth', 'radius', 'padding', 'opacity'];
const PILL = ['color', 'background', 'borderColor', 'borderWidth', 'radius', 'fontSize', 'weight'];
const ELEMENTS = {
  header: ['השורה העליונה', ['background', 'borderColor']],
  'hero-title': ['כותרת ראשית', TEXT],
  'hero-subtitle': ['כותרת משנה', TEXT],
  search: ['שורת החיפוש', ['background', 'borderColor', 'borderWidth', 'radius']],
  card: ['כרטיס פטרייה', ['background', 'borderColor', 'borderWidth', 'radius', 'opacity']],
  'card-image': ['רקע התמונה בכרטיס', ['background']],
  'card-title': ['שם הפטרייה בכרטיס', ['color', 'fontSize', 'weight', 'align']],
  'card-subtitle': ['שורות הכרטיס', ['color', 'fontSize', 'weight', 'align', 'lineHeight']],
  'review-button': ['כפתור כתיבת ביקורת', PILL],
  'reviews-title': ['כותרת הביקורות', TEXT],
  'review-card': ['כרטיס ביקורת', BOX],
  'review-text': ['טקסט של ביקורת', TEXT],
  footer: ['תחתית האתר', ['color', 'background', 'padding']],
  'page-image': ['תמונת הפטרייה', ['background', 'borderColor', 'borderWidth', 'radius']],
  'page-title': ['שם הפטרייה בעמוד', ['color', 'fontSize', 'weight']],
  'page-latin': ['השם המדעי', ['color', 'fontSize', 'weight']],
  'page-tab': ['לשוניות העמוד', PILL],
  'page-section': ['תיבת תוכן', BOX],
  'page-label': ['כותרת של תיבה', TEXT],
  'page-text': ['הטקסט של אודות', ['color', 'fontSize', 'align', 'lineHeight']],
  'page-tag': ['תגית של מצב', PILL]
};
const LABELS = {
  color: 'צבע הטקסט', background: 'צבע הרקע', borderColor: 'צבע המסגרת', borderWidth: 'עובי המסגרת', radius: 'עיגול הפינות', weight: 'עובי האותיות',
  align: 'יישור', opacity: 'שקיפות', fontSize: 'גודל האותיות', lineHeight: 'מרווח בין שורות', padding: 'מרווח פנימי', spaceAbove: 'רווח מעל', spaceBelow: 'רווח מתחת'
};
// min, max, step, unit
const RANGES = {
  borderWidth: [0, 12, 1, 'px'], radius: [0, 80, 1, 'px'], opacity: [0.1, 1, 0.05, ''], fontSize: [10, 140, 1, 'px'],
  lineHeight: [0.9, 2.6, 0.05, ''], padding: [0, 120, 1, 'px'], spaceAbove: [0, 160, 1, 'px'], spaceBelow: [0, 160, 1, 'px']
};
const CHOICES = {
  weight: [[400, 'רגיל'], [600, 'חצי מודגש'], [700, 'מודגש'], [900, 'עבה מאוד']],
  align: [['start', 'לתחילת השורה'], ['center', 'למרכז'], ['end', 'לסוף השורה']]
};
const THEME = [['background', 'רקע האתר', '--bg-primary'], ['accent', 'צבע ההדגשה', '--accent-primary'], ['text', 'טקסט ראשי', '--text-primary'], ['muted', 'טקסט משני', '--text-secondary']];
const MUSHROOM = [['top', 'גוון עליון', '--mush-top'], ['bottom', 'גוון תחתון', '--mush-bottom'], ['text', 'טקסט', '--mush-text']];

// ---------- what the page looks like now ----------
function toHex(cssColor) {
  const canvas = toHex.canvas ||= document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  canvas.clearRect(0, 0, 1, 1);
  canvas.fillStyle = '#000000';
  canvas.fillStyle = cssColor;
  canvas.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = canvas.getImageData(0, 0, 1, 1).data;
  return a ? `#${[r, g, b].map((x) => x.toString(16).padStart(2, '0')).join('')}` : null;
}
const nearest = (value, list) => list.reduce((best, x) => (Math.abs(x - value) < Math.abs(best - value) ? x : best));
function measure(el) {
  const s = el.ownerDocument.defaultView.getComputedStyle(el);
  const px = (v) => Math.round(parseFloat(v) || 0);
  const start = s.direction === 'rtl' ? 'right' : 'left';
  return {
    color: toHex(s.color), background: toHex(s.backgroundColor), borderColor: toHex(s.borderTopColor), borderWidth: px(s.borderTopWidth), radius: Math.min(80, px(s.borderTopLeftRadius)),
    weight: nearest(Number(s.fontWeight), CHOICES.weight.map(([v]) => v)), align: s.textAlign === 'center' ? 'center' : ['start', start].includes(s.textAlign) ? 'start' : 'end',
    opacity: Number(s.opacity), fontSize: px(s.fontSize), lineHeight: Math.round((parseFloat(s.lineHeight) / parseFloat(s.fontSize) || 1.2) * 20) / 20,
    padding: px(s.paddingTop), spaceAbove: px(s.marginTop), spaceBelow: px(s.marginBottom)
  };
}
function readColors(doc) {
  const view = doc.defaultView;
  const out = { theme: {}, mushrooms: {} };
  for (const [k, , name] of THEME) out.theme[k] = toHex(view.getComputedStyle(doc.body).getPropertyValue(name).trim());
  const probe = doc.createElement('div');
  doc.getElementById('root').append(probe);
  for (const slug of MUSHROOM_IDS) {
    probe.className = slug;
    out.mushrooms[slug] = Object.fromEntries(MUSHROOM.map(([k, , name]) => [k, toHex(view.getComputedStyle(probe).getPropertyValue(name).trim())]));
  }
  probe.remove();
  return out;
}
const luminance = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)).reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
const hardToRead = (a, b) => {
  if (!a || !b) return false;
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05) < 4.5;
};

// ---------- controls ----------
function Row({ label, changed, onReset, children }) {
  return (
    <div className="wfa-control">
      <span className="wfa-control-label">{label}</span>
      {children}
      <button type="button" className="wfa-icon" aria-label={`${label}: חזרה למקור`} title="חזרה למקור" style={{ visibility: changed ? 'visible' : 'hidden' }} onClick={onReset}><RotateCcw size={15} /></button>
    </div>
  );
}
function ColorInput({ label, value, onChange }) {
  const [text, setText] = useState(null);
  const shown = (value || '').slice(0, 7);
  return (
    <div className="wfa-color">
      <input type="color" aria-label={label} value={shown || '#000000'} onChange={(e) => onChange(e.target.value)} />
      <input
        className="wfa-input" dir="ltr" aria-label={`${label}, קוד צבע`} placeholder="שקוף" maxLength={7} value={text ?? shown}
        onChange={(e) => {
          const v = e.target.value.trim();
          setText(v);
          if (/^#[0-9a-f]{6}$/i.test(v)) onChange(v);
        }}
        onBlur={() => setText(null)}
      />
    </div>
  );
}
function Control({ prop, value, changed, onChange, onReset }) {
  const label = LABELS[prop];
  let input;
  if (RANGES[prop]) {
    const [min, max, step, unit] = RANGES[prop];
    const shown = Math.min(max, Math.max(min, value ?? min));
    input = (
      <div className="wfa-range">
        <input type="range" aria-label={label} min={min} max={max} step={step} value={shown} onChange={(e) => onChange(Number(e.target.value))} />
        <output dir="ltr">{prop === 'opacity' ? `${Math.round(shown * 100)}%` : `${shown}${unit}`}</output>
      </div>
    );
  } else if (CHOICES[prop]) {
    input = (
      <select className="wfa-input" aria-label={label} value={value ?? ''} onChange={(e) => onChange(CHOICES[prop].find(([v]) => String(v) === e.target.value)[0])}>
        {CHOICES[prop].map(([v, name]) => <option key={v} value={v}>{name}</option>)}
      </select>
    );
  } else input = <ColorInput label={label} value={value} onChange={onChange} />;
  return <Row label={label} changed={changed} onReset={onReset}>{input}</Row>;
}

const set = (obj, [key, ...rest], value) => {
  const next = { ...obj };
  if (rest.length) next[key] = set(obj?.[key] || {}, rest, value);
  else if (value === undefined) delete next[key];
  else next[key] = value;
  return next;
};
const get = (obj, path) => path.reduce((o, k) => o?.[k], obj);
const WIDTHS = { desktop: 1360, phone: 390 };

// A full screen: the real site in a frame, and next to it the colors and styles. Nothing
// reaches the visitors before "publish".
export default function DesignEditor({ saved, lang, names, startPath, onClose, onSaved }) {
  const design = useUndo(cleanDesign(saved));
  const [tab, setTab] = useState('element');
  const [device, setDevice] = useState(() => (window.innerWidth <= 768 ? 'phone' : 'desktop'));
  const [picking, setPicking] = useState(true);
  const [selected, setSelected] = useState(null); // { id, slug }
  const [onlyThis, setOnlyThis] = useState(false);
  const [now, setNow] = useState(null);
  const [colors, setColors] = useState(null);
  const [loads, setLoads] = useState(0);
  const [path, setPath] = useState(startPath);
  const [dialog, setDialog] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const frame = useRef(null);
  const stage = useRef(null);
  const [box, setBox] = useState({ width: 800, height: 600 });
  const current = JSON.stringify(cleanDesign(design.value));
  const dirty = current !== JSON.stringify(cleanDesign(saved));
  const key = selected && (onlyThis && selected.slug ? `${selected.id}@${selected.slug}` : selected.id);

  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => setBox({ width: entry.contentRect.width, height: entry.contentRect.height }));
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);
  const scale = Math.min(1, box.width / WIDTHS[device]);

  // The frame asks for the design when its page is ready, and gets every change after that.
  const send = useCallback(() => {
    frame.current?.contentWindow.postMessage({ type: PREVIEW_MESSAGE, design: current }, window.location.origin);
  }, [current]);
  useEffect(() => {
    send();
    const answer = (e) => {
      if (e.source === frame.current?.contentWindow && e.origin === window.location.origin && e.data?.type === PREVIEW_READY) send();
    };
    window.addEventListener('message', answer);
    return () => window.removeEventListener('message', answer);
  }, [send]);

  // Reads from the page what each control should show when nothing was chosen for it.
  useEffect(() => {
    const timer = setTimeout(() => {
      const doc = frame.current?.contentDocument;
      if (!doc?.getElementById('root')) return;
      const el = selected && doc.querySelector(selectorOf(selected.slug && TARGETS[selected.id].per ? `${selected.id}@${selected.slug}` : selected.id));
      setNow(el ? measure(el) : null);
      setColors(readColors(doc));
    }, 120);
    return () => clearTimeout(timer);
  }, [current, selected, device, loads]);

  // Choosing by a click on the page itself.
  useEffect(() => {
    const doc = frame.current?.contentDocument;
    if (!doc?.body || !loads) return;
    const find = (target) => {
      let best = null;
      for (const id of Object.keys(ELEMENTS)) {
        const el = target.closest?.(TARGETS[id].sel);
        if (el && (!best || best.el.contains(el))) best = { id, el };
      }
      if (!best) return null;
      const { per } = TARGETS[best.id];
      const owner = per && best.el.closest(per === 'self' ? TARGETS[best.id].sel : per);
      return { id: best.id, el: best.el, slug: owner && MUSHROOM_IDS.find((s) => owner.classList.contains(s)) };
    };
    const style = doc.createElement('style');
    style.textContent = [
      picking && '[data-wfa-hover]{outline:2px dashed #38bdf8!important;outline-offset:2px} body *{cursor:crosshair!important}',
      selected && `#root ${selectorOf(key)}{outline:3px solid #38bdf8!important;outline-offset:2px}`
    ].filter(Boolean).join('');
    doc.head.append(style);
    let hovered = null;
    const hover = (e) => {
      hovered?.removeAttribute('data-wfa-hover');
      hovered = find(e.target)?.el;
      hovered?.setAttribute('data-wfa-hover', '');
    };
    const click = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const hit = find(e.target);
      if (!hit) return;
      setSelected({ id: hit.id, slug: hit.slug });
      setTab('element');
    };
    const block = (e) => { e.preventDefault(); e.stopPropagation(); };
    if (picking) {
      doc.addEventListener('mouseover', hover);
      doc.addEventListener('click', click, true);
      doc.addEventListener('submit', block, true);
    }
    return () => {
      hovered?.removeAttribute('data-wfa-hover');
      style.remove();
      doc.removeEventListener('mouseover', hover);
      doc.removeEventListener('click', click, true);
      doc.removeEventListener('submit', block, true);
    };
  }, [loads, picking, selected, key]);

  useEffect(() => {
    const keys = (e) => {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 'z' || e.target.matches?.('input:not([type=range]):not([type=color])')) return;
      e.preventDefault();
      (e.shiftKey ? design.redo : design.undo)();
    };
    window.addEventListener('keydown', keys);
    return () => window.removeEventListener('keydown', keys);
  }, [design.undo, design.redo]);
  useEffect(() => {
    if (!dirty) return;
    const warn = (e) => e.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  const publish = async () => {
    setBusy(true);
    setError('');
    try {
      await adminCall('save_design', { design: JSON.parse(current) });
      await onSaved();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  const change = (at, value) => design.set((d) => set(d, at, value), at.join(' '));
  const control = (prop) => {
    const part = PROPS[prop][1] === 'all' ? 'all' : device;
    const own = get(design.value, ['styles', key, part, prop]);
    return (
      <Control
        key={prop} prop={prop} value={own ?? now?.[prop]} changed={own !== undefined}
        onChange={(v) => change(['styles', key, part, prop], v)} onReset={() => change(['styles', key, part, prop], undefined)}
      />
    );
  };
  const colorRow = (at, label, fallback) => {
    const own = get(design.value, at);
    return (
      <Row key={label} label={label} changed={own !== undefined} onReset={() => change(at, undefined)}>
        <ColorInput label={label} value={own ?? fallback} onChange={(v) => change(at, v)} />
      </Row>
    );
  };
  const warning = <p className="wfa-warn">הטקסט קרוב מדי לצבע הרקע, וקשה לקרוא אותו.</p>;
  const mushroomName = selected?.slug && names[selected.slug];
  const props = selected ? ELEMENTS[selected.id][1] : [];
  const open = (next) => { setPath(next); setSelected(null); };

  return (
    <div className="wfa wfa-design" dir="rtl" lang="he" role="dialog" aria-modal="true" aria-label="עורך העיצוב">
      <header className="wfa-design-bar">
        <select className="wfa-input wfa-page" aria-label="העמוד שמוצג" value={path} onChange={(e) => open(e.target.value)}>
          <option value={homePath(lang)}>דף הבית</option>
          {MUSHROOM_IDS.map((id) => <option key={id} value={mushroomPath(lang, id, 'info')}>{names[id]}</option>)}
        </select>
        <div className="wfa-switch" role="group" aria-label="תצוגה">
          <button type="button" aria-pressed={device === 'desktop'} aria-label="מחשב" onClick={() => setDevice('desktop')}><Monitor size={17} /><span className="wfa-wide">מחשב</span></button>
          <button type="button" aria-pressed={device === 'phone'} aria-label="טלפון" onClick={() => setDevice('phone')}><Smartphone size={17} /><span className="wfa-wide">טלפון</span></button>
        </div>
        <div className="wfa-switch" role="group" aria-label="מה עושה לחיצה על העמוד">
          <button type="button" aria-pressed={picking} aria-label="בחירת רכיב" onClick={() => setPicking(true)}><MousePointerClick size={17} /><span className="wfa-wide">בחירה</span></button>
          <button type="button" aria-pressed={!picking} aria-label="גלישה באתר" onClick={() => setPicking(false)}><Navigation size={17} /><span className="wfa-wide">גלישה</span></button>
        </div>
        <span className="wfa-push" />
        <button type="button" className="wfa-icon" aria-label="צעד אחורה" title="צעד אחורה" disabled={!design.canUndo} onClick={design.undo}><Redo2 size={18} /></button>
        <button type="button" className="wfa-icon" aria-label="צעד קדימה" title="צעד קדימה" disabled={!design.canRedo} onClick={design.redo}><Undo2 size={18} /></button>
        <button type="button" className="wfa-btn primary" disabled={!dirty || busy} onClick={publish}>{busy ? 'מפרסם…' : 'פרסום'}</button>
        <button type="button" className="wfa-icon" aria-label="יציאה" title="יציאה" onClick={() => (dirty ? setDialog('leave') : onClose())}><X size={20} /></button>
      </header>

      <aside className="wfa-panel">
        <div className="wfa-tabs" role="group" aria-label="מה עורכים">
          <button type="button" aria-pressed={tab === 'element'} onClick={() => setTab('element')}>רכיב</button>
          <button type="button" aria-pressed={tab === 'site'} onClick={() => setTab('site')}>צבעי האתר</button>
          <button type="button" aria-pressed={tab === 'mushrooms'} onClick={() => setTab('mushrooms')}>צבעי הפטריות</button>
        </div>
        {error && <p className="wfa-error" role="alert">{error}</p>}

        {tab === 'element' && !selected && <p className="wfa-empty">לוחצים על משהו בעמוד, למשל כותרת או כרטיס, וכאן אפשר לשנות לו צבע, גודל ומרווחים.</p>}
        {tab === 'element' && selected && (
          <>
            <h2 className="wfa-panel-title">{ELEMENTS[selected.id][0]}</h2>
            {mushroomName && (
              <div className="wfa-switch full" role="group" aria-label="על מה זה חל">
                <button type="button" aria-pressed={!onlyThis} onClick={() => setOnlyThis(false)}>בכל הפטריות</button>
                <button type="button" aria-pressed={onlyThis} onClick={() => setOnlyThis(true)}>רק {mushroomName}</button>
              </div>
            )}
            {props.some((p) => PROPS[p][1] === 'all') && <h3>במחשב ובטלפון</h3>}
            {props.filter((p) => PROPS[p][1] === 'all').map(control)}
            {props.includes('color') && props.includes('background') && hardToRead(get(design.value, ['styles', key, 'all', 'color']) ?? now?.color, get(design.value, ['styles', key, 'all', 'background']) ?? now?.background) && warning}
            {props.some((p) => PROPS[p][1] === 'size') && <h3>{device === 'phone' ? 'רק בטלפון' : 'רק במחשב'}</h3>}
            {props.filter((p) => PROPS[p][1] === 'size').map(control)}
            {get(design.value, ['styles', key]) && (
              <button type="button" className="wfa-btn" onClick={() => change(['styles', key], undefined)}><RotateCcw size={15} /> איפוס הרכיב הזה</button>
            )}
          </>
        )}

        {tab === 'site' && (
          <>
            {THEME.map(([k, label]) => colorRow(['theme', k], label, colors?.theme[k]))}
            {hardToRead(design.value.theme.text ?? colors?.theme.text, design.value.theme.background ?? colors?.theme.background) && warning}
          </>
        )}
        {tab === 'mushrooms' && MUSHROOM_IDS.map((slug) => {
          const shown = (k) => get(design.value, ['mushrooms', slug, k]) ?? colors?.mushrooms[slug][k];
          return (
            <section className="wfa-palette" key={slug}>
              <h3><span className="wfa-swatch" style={{ background: `linear-gradient(${shown('top')}, ${shown('bottom')})` }} /> {names[slug]}</h3>
              {MUSHROOM.map(([k, label]) => colorRow(['mushrooms', slug, k], label, colors?.mushrooms[slug][k]))}
              {hardToRead(shown('text'), shown('bottom')) && warning}
            </section>
          );
        })}
      </aside>

      <div className={`wfa-stage ${device}`} ref={stage}>
        <div style={{ width: WIDTHS[device] * scale, height: box.height }}>
          <iframe
            ref={frame} title="האתר" name={PREVIEW_NAME} src={path} onLoad={() => setLoads((n) => n + 1)}
            style={{ width: WIDTHS[device], height: box.height / scale, transform: `scale(${scale})` }}
          />
        </div>
      </div>

      {dialog === 'leave' && (
        <Dialog title="לצאת בלי לפרסם?" onClose={() => setDialog(null)}>
          <p>השינויים בעיצוב עוד לא פורסמו. אם יוצאים עכשיו הם נמחקים.</p>
          <div className="wfa-actions">
            <button type="button" className="wfa-btn wfa-danger" onClick={onClose}>לצאת בלי לפרסם</button>
            <button type="button" className="wfa-btn" onClick={() => setDialog(null)}>להישאר בעורך</button>
          </div>
        </Dialog>
      )}
    </div>
  );
}
