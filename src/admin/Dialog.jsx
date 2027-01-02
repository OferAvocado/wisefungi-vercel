import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export default function Dialog({ title, onClose, wide, children }) {
  const ref = useRef(null);
  useEffect(() => { if (!ref.current.open) ref.current.showModal(); }, []);
  return (
    <dialog
      ref={ref} className={`wfa wfa-dialog ${wide ? 'wide' : ''}`} dir="rtl" lang="he" aria-label={title}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onMouseDown={(e) => { if (e.target === ref.current) onClose(); }}
    >
      <div className="wfa-dialog-body">
        <header><h2>{title}</h2><button type="button" className="wfa-icon" aria-label="סגירה" onClick={onClose}><X size={18} /></button></header>
        {children}
      </div>
    </dialog>
  );
}
