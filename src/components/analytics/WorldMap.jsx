import { useEffect, useMemo, useRef, useState } from 'react';
import { countryName, number } from './format';

const SHADES = ['#1f5135', '#2b7a4b', '#35a862', '#5fe08f'];

export default function WorldMap({ geo, selected, onSelect }) {
  const [svg, setSvg] = useState('');
  const [failed, setFailed] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [tip, setTip] = useState(null);
  const frame = useRef(null);
  const drag = useRef(null);

  useEffect(() => {
    fetch('/world.svg')
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error('world.svg'))))
      .then((text) => setSvg(text.slice(text.indexOf('<svg')).replace(/<title>.*?<\/title>/s, '')))
      .catch(() => setFailed(true));
  }, []);
  const html = useMemo(() => ({ __html: svg }), [svg]);

  const visits = useMemo(() => new Map(geo.map((g) => [g.country.toLowerCase(), g.views])), [geo]);
  const max = Math.max(1, ...visits.values());
  // Countries made of several parts are groups in the map, so the parts inside them are colored too.
  const colors = [...visits]
    .filter(([code]) => /^[a-z]{2}$/.test(code))
    .map(([code, views]) => {
      const shade = SHADES[Math.min(3, Math.floor(Math.sqrt(views / max) * 4))];
      const ring = selected?.toLowerCase() === code ? 'stroke:#fff;stroke-width:1.4px;' : '';
      return `.an-map #${code},.an-map #${code} path{fill:${shade};${ring}}`;
    }).join('');

  const place = (e) => {
    const code = e.target.closest?.('[id]')?.id;
    return /^[a-z]{2}$/.test(code || '') ? code : null;
  };
  const clamp = ({ x, y }, z) => {
    const { width, height } = frame.current.getBoundingClientRect();
    const mx = (width * (z - 1)) / 2;
    const my = (height * (z - 1)) / 2;
    return { x: Math.min(mx, Math.max(-mx, x)), y: Math.min(my, Math.max(-my, y)) };
  };
  const zoomTo = (z) => {
    const next = Math.min(6, Math.max(1, z));
    setZoom(next);
    setPan((p) => clamp({ x: (p.x * next) / zoom, y: (p.y * next) / zoom }, next));
  };

  const onPointerDown = (e) => {
    drag.current = { x: e.clientX, y: e.clientY, pan, moved: false };
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (d && e.buttons && zoom > 1) {
      const dx = e.clientX - d.x;
      const dy = e.clientY - d.y;
      if (Math.abs(dx) + Math.abs(dy) > 5) d.moved = true;
      if (d.moved) {
        setTip(null);
        setPan(clamp({ x: d.pan.x + dx, y: d.pan.y + dy }, zoom));
        return;
      }
    }
    const code = place(e);
    const box = frame.current.getBoundingClientRect();
    setTip(code ? { code, x: e.clientX - box.left, y: e.clientY - box.top, width: box.width } : null);
  };
  const onClick = (e) => {
    const code = place(e);
    if (!drag.current?.moved && code && visits.has(code)) onSelect(code.toUpperCase());
  };

  if (failed) return <p className="an-empty">המפה לא נטענה. הנתונים מופיעים ברשימת המדינות.</p>;
  return (
    <div className="an-map-frame" ref={frame} dir="ltr">
      <style>{colors}</style>
      <div
        className="an-map" dangerouslySetInnerHTML={html} role="img" aria-label="מפת צפיות לפי מדינה. אותם נתונים מופיעים ברשימת המדינות."
        style={{ transform: `translate(${pan.x}px,${pan.y}px) scale(${zoom})`, touchAction: zoom > 1 ? 'none' : 'pan-y', cursor: zoom > 1 ? 'grab' : undefined }}
        onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerLeave={() => setTip(null)} onClick={onClick}
      />
      <div className="an-zoom">
        <button type="button" onClick={() => zoomTo(zoom * 1.6)} aria-label="הגדלת המפה" disabled={zoom >= 6}>+</button>
        <button type="button" onClick={() => zoomTo(zoom / 1.6)} aria-label="הקטנת המפה" disabled={zoom <= 1}>−</button>
      </div>
      <div className="an-scale" dir="rtl"><span>מעט</span>{SHADES.map((c) => <i key={c} style={{ background: c }} />)}<span>הרבה</span></div>
      {tip && (
        <div className="an-tip" dir="rtl" style={{ left: Math.min(Math.max(tip.x, 75), tip.width - 75), top: Math.max(0, tip.y - 66) }}>
          <b>{number(visits.get(tip.code) || 0)} <small>צפיות</small></b>
          <span>{countryName(tip.code.toUpperCase())}</span>
        </div>
      )}
    </div>
  );
}
