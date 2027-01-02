import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Bold, Eraser, Italic, List, Plus, Trash2, Underline, X } from 'lucide-react';

export function AutoTextarea({ value, onChange, className = '', ...props }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const fit = () => {
      ref.current.style.height = 'auto';
      ref.current.style.height = `${ref.current.scrollHeight + 2}px`;
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [value]);
  return <textarea ref={ref} rows={1} className={`wfa-input ${className}`} value={value} onChange={(e) => onChange(e.target.value)} {...props} />;
}

// A list of lines: Enter adds one below, the arrows move a line.
export function ListField({ label, items, onChange, addLabel, blank = '', renderLine }) {
  const box = useRef(null);
  const focusAt = useRef(null);
  useEffect(() => {
    if (focusAt.current === null) return;
    box.current.querySelectorAll('textarea')[focusAt.current]?.focus();
    focusAt.current = null;
  });

  const replace = (i, value) => onChange(items.map((x, at) => (at === i ? value : x)));
  const insert = (i) => { focusAt.current = i; onChange([...items.slice(0, i), blank, ...items.slice(i)]); };
  const move = (i, to) => {
    const next = [...items];
    [next[i], next[to]] = [next[to], next[i]];
    onChange(next);
  };
  const line = (item, i) => {
    const input = {
      'aria-label': `${label}, שורה ${i + 1}`,
      onKeyDown: (e) => {
        if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); insert(i + 1); }
      }
    };
    return renderLine ? renderLine(item, (v) => replace(i, v), input) : <AutoTextarea value={item} onChange={(v) => replace(i, v)} {...input} />;
  };

  return (
    <div className="wfa-list" ref={box}>
      {items.map((item, i) => (
        <div className="wfa-line" key={i}>
          <div className="wfa-line-main">{line(item, i)}</div>
          <div className="wfa-line-tools">
            <button type="button" className="wfa-icon" aria-label="להעלות שורה" disabled={i === 0} onClick={() => move(i, i - 1)}><ArrowUp size={16} /></button>
            <button type="button" className="wfa-icon" aria-label="להוריד שורה" disabled={i === items.length - 1} onClick={() => move(i, i + 1)}><ArrowDown size={16} /></button>
            <button type="button" className="wfa-icon wfa-danger" aria-label="למחוק שורה" onClick={() => onChange(items.filter((_, at) => at !== i))}><Trash2 size={16} /></button>
          </div>
        </div>
      ))}
      <button type="button" className="wfa-add" onClick={() => insert(items.length)}><Plus size={16} /> {addLabel}</button>
    </div>
  );
}

// Short words. Several can be pasted at once, separated by commas or lines.
export function WordsField({ label, words, onChange }) {
  const [text, setText] = useState('');
  const add = () => {
    const fresh = [...new Set(text.split(/[,\n]/).map((w) => w.trim()).filter(Boolean))].filter((w) => !words.includes(w));
    if (fresh.length) onChange([...words, ...fresh]);
    setText('');
  };
  return (
    <div>
      <div className="wfa-words">
        {words.map((w, i) => (
          <span className="wfa-word" key={`${w}${i}`}>
            {w}
            <button type="button" aria-label={`להסיר את ${w}`} onClick={() => onChange(words.filter((_, at) => at !== i))}><X size={14} /></button>
          </span>
        ))}
      </div>
      <div className="wfa-row">
        <input
          className="wfa-input" aria-label={label} placeholder="מילה חדשה. אפשר להדביק כמה, עם פסיקים ביניהן" value={text}
          onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); add(); } }}
        />
        <button type="button" className="wfa-btn" onClick={add} disabled={!text.trim()}>הוספה</button>
      </div>
    </div>
  );
}

const TOOLS = [
  ['bold', 'מודגש', Bold], ['italic', 'נטוי', Italic], ['underline', 'קו תחתון', Underline], ['insertUnorderedList', 'רשימה', List]
];

export function RichTextEditor({ label, value, onChange }) {
  const ref = useRef(null);
  const [active, setActive] = useState({});
  useEffect(() => {
    if (ref.current.innerHTML !== value) ref.current.innerHTML = value || '';
  }, [value]);

  useEffect(() => {
    const read = () => {
      if (!ref.current?.contains(document.getSelection()?.anchorNode)) return;
      setActive(Object.fromEntries(TOOLS.map(([cmd]) => [cmd, document.queryCommandState(cmd)])));
    };
    document.addEventListener('selectionchange', read);
    return () => document.removeEventListener('selectionchange', read);
  }, []);

  const run = (cmd, arg) => {
    ref.current.focus();
    document.execCommand(cmd, false, arg);
    onChange(ref.current.innerHTML);
  };
  // The buttons must not take the selection away from the text.
  const keep = (e) => e.preventDefault();

  return (
    <div className="wfa-rich rich-text-container">
      <div className="wfa-rich-tools" role="toolbar" aria-label={`עיצוב הטקסט: ${label}`}>
        {TOOLS.map(([cmd, name, Icon]) => (
          <button key={cmd} type="button" className="wfa-icon" aria-label={name} title={name} aria-pressed={Boolean(active[cmd])} onMouseDown={keep} onClick={() => run(cmd)}><Icon size={17} /></button>
        ))}
        <span className="wfa-sep" />
        <button type="button" className="wfa-icon" title="טקסט קטן" aria-label="טקסט קטן" onMouseDown={keep} onClick={() => run('fontSize', '2')}><span style={{ fontSize: 13 }}>א</span></button>
        <button type="button" className="wfa-icon" title="טקסט רגיל" aria-label="טקסט רגיל" onMouseDown={keep} onClick={() => run('fontSize', '3')}><span style={{ fontSize: 17 }}>א</span></button>
        <button type="button" className="wfa-icon" title="טקסט גדול" aria-label="טקסט גדול" onMouseDown={keep} onClick={() => run('fontSize', '5')}><span style={{ fontSize: 22 }}>א</span></button>
        <span className="wfa-sep" />
        <button type="button" className="wfa-icon" title="ניקוי עיצוב" aria-label="ניקוי עיצוב" onMouseDown={keep} onClick={() => run('removeFormat')}><Eraser size={17} /></button>
      </div>
      <div
        ref={ref} className="wfa-rich-text" contentEditable suppressContentEditableWarning role="textbox" aria-multiline="true" aria-label={label}
        onFocus={() => document.execCommand('defaultParagraphSeparator', false, 'p')}
        onInput={() => onChange(ref.current.innerHTML)}
        onPaste={(e) => {
          // Text from Word or from a website comes without its fonts and colors.
          e.preventDefault();
          document.execCommand('insertText', false, e.clipboardData.getData('text/plain'));
        }}
      />
    </div>
  );
}
