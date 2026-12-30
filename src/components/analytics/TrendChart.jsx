import { useEffect, useRef, useState } from 'react';
import { ticks, shortTime, longTime } from './format';

const HEIGHT = 260;
const PAD = { top: 14, right: 24, bottom: 30, left: 44 };

export default function TrendChart({ series, previous, metric, bucket }) {
  const box = useRef(null);
  const [width, setWidth] = useState(0);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  const { key, format, label } = metric;
  const max = Math.max(1, ...series.map((d) => d[key]), ...previous.map((d) => d[key]));
  const scale = ticks(max, key === 'seconds');
  const top = scale[scale.length - 1];
  const innerWidth = Math.max(0, width - PAD.left - PAD.right);
  const innerHeight = HEIGHT - PAD.top - PAD.bottom;
  const x = (i) => PAD.left + (series.length > 1 ? (i / (series.length - 1)) * innerWidth : innerWidth / 2);
  const y = (v) => PAD.top + innerHeight - (v / top) * innerHeight;
  const line = (rows) => rows.map((d, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(d[key]).toFixed(1)}`).join('');
  const past = previous.slice(0, series.length);
  const every = Math.max(1, Math.ceil(series.length / Math.max(2, Math.floor(innerWidth / 64))));
  const index = active !== null && active < series.length ? active : null;
  const point = index === null ? null : series[index];

  const track = (e) => {
    const { left } = box.current.getBoundingClientRect();
    const i = Math.round(((e.clientX - left - PAD.left) / (innerWidth || 1)) * (series.length - 1));
    setActive(Math.min(series.length - 1, Math.max(0, i)));
  };
  const onKeyDown = (e) => {
    const move = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!move) return;
    e.preventDefault();
    setActive((i) => Math.min(series.length - 1, Math.max(0, (i ?? series.length) + move)));
  };

  return (
    <div
      ref={box} className="an-chart" dir="ltr" tabIndex={0} role="group"
      aria-label={`גרף ${label}. חצים ימינה ושמאלה עוברים בין הנקודות.`}
      onPointerMove={track} onPointerDown={track} onPointerLeave={() => setActive(null)}
      onKeyDown={onKeyDown} onBlur={() => setActive(null)}
    >
      <svg width={width} height={HEIGHT} aria-hidden="true">
        {scale.map((v) => (
          <g key={v}>
            <line x1={PAD.left} x2={width - PAD.right} y1={y(v)} y2={y(v)} className="an-grid" />
            <text x={PAD.left - 8} y={y(v) + 4} textAnchor="end">{key === 'seconds' ? `${Math.floor(v / 60)}:${String(v % 60).padStart(2, '0')}` : v.toLocaleString('en')}</text>
          </g>
        ))}
        {series.map((d, i) => (series.length - 1 - i) % every === 0 && (
          <text key={d.t} x={x(i)} y={HEIGHT - 8} textAnchor="middle">{shortTime(d.t, bucket)}</text>
        ))}
        {series.length > 1 && <path d={`${line(series)}L${x(series.length - 1)},${y(0)}L${x(0)},${y(0)}Z`} className="an-area" />}
        {past.length > 1 && <path d={line(past)} className="an-line an-line-past" />}
        <path d={line(series)} className="an-line" />
        {point && <line x1={x(index)} x2={x(index)} y1={PAD.top} y2={y(0)} className="an-crosshair" />}
        {point && past[index] && <circle cx={x(index)} cy={y(past[index][key])} r="4" className="an-dot an-dot-past" />}
        <circle cx={x(index ?? series.length - 1)} cy={y(series[index ?? series.length - 1][key])} r="5" className="an-dot" />
      </svg>
      {point && (
        <div className="an-tip" dir="rtl" role="status" style={{ left: Math.min(Math.max(x(index), 95), Math.max(95, width - 95)) }}>
          <span>{longTime(point.t, bucket)}</span>
          <b>{format(point[key])} <small>{label}</small></b>
          {past[index] && <span>בתקופה הקודמת: {format(past[index][key])}</span>}
        </div>
      )}
    </div>
  );
}
