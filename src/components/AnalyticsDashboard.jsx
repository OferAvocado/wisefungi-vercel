import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ArrowDown, ArrowUp, Download, RefreshCw, X, AlertTriangle } from 'lucide-react';
import TrendChart from './analytics/TrendChart';
import WorldMap from './analytics/WorldMap';
import { number, duration, countryName, langName, pageName, pageKind, longTime, dayLabel, downloadCsv } from './analytics/format';
import './analytics/analytics.css';

const RANGES = [
  ['today', 'היום'], ['7d', '7 ימים'], ['30d', '30 ימים'], ['90d', '90 ימים'], ['ytd', 'השנה'], ['all', 'הכול'], ['custom', 'תאריכים']
];
const METRICS = [
  { key: 'views', label: 'צפיות', format: number, note: 'כל פתיחה של דף' },
  { key: 'visitors', label: 'מבקרים', format: number, note: 'מי שחזר ביום אחר נספר שוב' },
  { key: 'seconds', label: 'זמן ממוצע בדף', format: duration, note: 'עד 30 דקות לצפייה' }
];
const WEEKDAYS = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
const REFRESH_MS = 60000;

const sumBy = (rows, key) => {
  const totals = new Map();
  for (const row of rows) totals.set(row[key], (totals.get(row[key]) || 0) + row.views);
  return [...totals].map(([id, views]) => ({ id, views })).sort((a, b) => b.views - a.views);
};

function Delta({ now, before }) {
  if (!before) return <span className="an-delta">אין נתונים להשוואה</span>;
  const change = Math.round(((now - before) / before) * 100);
  if (!change) return <span className="an-delta">ללא שינוי מהתקופה הקודמת</span>;
  const Icon = change > 0 ? ArrowUp : ArrowDown;
  return (
    <span className={`an-delta ${change > 0 ? 'is-up' : 'is-down'}`}>
      <Icon size={14} aria-hidden="true" />
      <b>{number(Math.abs(change))}%</b> {change > 0 ? 'יותר' : 'פחות'}<span className="an-delta-rest"> מהתקופה הקודמת</span>
    </span>
  );
}

function Tabs({ label, options, value, onChange }) {
  return (
    <div className="an-tabs" role="group" aria-label={label}>
      {options.map(([id, text]) => (
        <button key={id} type="button" aria-pressed={value === id} onClick={() => onChange(id)}>{text}</button>
      ))}
    </div>
  );
}

function BarList({ rows, selected, onSelect, empty = 'אין צפיות בטווח הזה' }) {
  const [all, setAll] = useState(false);
  if (!rows.length) return <p className="an-empty">{empty}</p>;
  const total = rows.reduce((sum, r) => sum + r.views, 0);
  const shown = all ? rows : rows.slice(0, 8);
  return (
    <>
      <ul className="an-bars">
        {shown.map((row) => {
          const content = (
            <>
              <span className="an-bar-name">{row.name}{row.kind && <small>{row.kind}</small>}</span>
              <span className="an-bar-value">{number(row.views)}<small>{Math.round((row.views / total) * 100)}%</small></span>
              <span className="an-bar-track"><i style={{ width: `${(row.views / rows[0].views) * 100}%` }} /></span>
            </>
          );
          return (
            <li key={row.id}>
              {onSelect && row.id
                ? <button type="button" className="an-bar" aria-pressed={selected === row.id} title="סינון כל המסך" onClick={() => onSelect(row.id)}>{content}</button>
                : <div className="an-bar">{content}</div>}
            </li>
          );
        })}
      </ul>
      {rows.length > 8 && (
        <button type="button" className="an-more" onClick={() => setAll(!all)}>{all ? 'הצג פחות' : `הצג את כל ה-${rows.length}`}</button>
      )}
    </>
  );
}

function Columns({ rows, every, dir }) {
  const max = Math.max(1, ...rows.map((r) => r.views));
  return (
    <div className="an-columns" dir={dir}>
      {rows.map((r, i) => (
        <div key={r.name} className="an-column" tabIndex={0} aria-label={`${r.long}: ${number(r.views)} צפיות`}>
          <span className="an-column-tip" dir="rtl"><b>{number(r.views)}</b> {r.long}</span>
          <div className="an-column-slot"><i style={{ height: `${(r.views / max) * 100}%` }} /></div>
          <span className="an-column-name">{i % every === 0 ? r.name : '\u00a0'}</span>
        </div>
      ))}
    </div>
  );
}

function summary({ overview, previous, series, range, pages }) {
  if (!overview.views) return 'לא נרשמו צפיות בטווח הזה.';
  const parts = [];
  if (previous?.views) {
    const change = Math.round(((overview.views - previous.views) / previous.views) * 100);
    parts.push(change ? `${Math.abs(change)}% ${change > 0 ? 'יותר' : 'פחות'} צפיות מהתקופה הקודמת.` : 'מספר הצפיות זהה לתקופה הקודמת.');
  }
  const best = series.reduce((a, b) => (b.views > a.views ? b : a));
  if (series.length > 1) parts.push(`השיא: ${longTime(best.t, range.bucket)}, עם ${number(best.views)} צפיות.`);
  const top = sumBy(pages, 'page').slice(0, 2);
  if (top.length > 1) parts.push(`הדף הנצפה ביותר: ${pageName(top[0].id)}.`);
  return parts.join(' ');
}

export default function AnalyticsDashboard({ onBack }) {
  const [timeframe, setTimeframe] = useState('7d');
  const [draft, setDraft] = useState({ startDate: '', endDate: '' });
  const [dates, setDates] = useState(null);
  const [country, setCountry] = useState(null);
  const [page, setPage] = useState(null);
  const [metricKey, setMetricKey] = useState('views');
  const [pagesView, setPagesView] = useState('pages');
  const [timesView, setTimesView] = useState('hours');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updatedAt, setUpdatedAt] = useState(null);
  const request = useRef(null);

  // The dashboard uses the regular mouse cursor and its own page scrolling.
  useEffect(() => {
    const classes = ['acc-standard-cursor', 'an-page'];
    const had = document.documentElement.classList.contains(classes[0]);
    document.documentElement.classList.add(...classes);
    return () => document.documentElement.classList.remove(...(had ? classes.slice(1) : classes));
  }, []);

  const load = useCallback(async () => {
    if (timeframe === 'custom' && !dates) return;
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setLoading(true);
    try {
      const params = new URLSearchParams({ timeframe, tz: Intl.DateTimeFormat().resolvedOptions().timeZone });
      if (timeframe === 'custom') Object.entries(dates).forEach(([k, v]) => params.set(k, v));
      if (country) params.set('country', country);
      if (page) params.set('page', page);
      const res = await fetch(`/api/analytics_admin?${params}`, {
        headers: { Authorization: localStorage.getItem('adminToken') }, signal: controller.signal
      });
      if (res.status === 401) {
        localStorage.removeItem('adminToken');
        window.location.reload();
        return;
      }
      if (!res.ok) throw new Error('load');
      setData(await res.json());
      setError(null);
      setUpdatedAt(new Date());
    } catch (err) {
      if (err.name === 'AbortError') return;
      setError('הנתונים לא נטענו. בדוק את החיבור ונסה שוב.');
    }
    if (request.current === controller) setLoading(false);
  }, [timeframe, dates, country, page]);

  useEffect(() => {
    load();
    const timer = setInterval(() => { if (!document.hidden) load(); }, REFRESH_MS);
    return () => { clearInterval(timer); request.current?.abort(); };
  }, [load]);

  const metric = METRICS.find((m) => m.key === metricKey);
  const lists = useMemo(() => {
    if (!data) return null;
    const pages = sumBy(data.pages, 'page').map((r) => ({ ...r, name: pageName(r.id), kind: pageKind(r.id) }));
    return {
      pages,
      mushrooms: pages.filter((r) => r.id.startsWith('/mushroom/')).map((r) => ({ ...r, kind: '' })),
      langs: sumBy(data.pages, 'lang').map((r) => ({ ...r, name: langName(r.id) })),
      countries: data.geo.map((r) => ({ id: r.country, views: r.views, name: countryName(r.country) })),
      hours: Array.from({ length: 24 }, (_, h) => ({
        name: String(h), long: `בין ${h}:00 ל-${h + 1}:00`, views: data.times.filter((t) => t.hour === h).reduce((s, t) => s + t.views, 0)
      })),
      weekdays: WEEKDAYS.map((name, d) => ({
        name, long: `ביום ${name}`, views: data.times.filter((t) => t.weekday === d).reduce((s, t) => s + t.views, 0)
      }))
    };
  }, [data]);

  const exportCsv = () => downloadCsv(`wise-fungi-${data.range.from}-${data.range.to}.csv`, [
    ['תאריך', 'צפיות', 'מבקרים', 'זמן ממוצע בדף (שניות)'],
    ...data.series.map((d) => [d.t.replace('T', ' '), d.views, d.visitors, d.seconds]),
    [], ['דף', 'כתובת', 'צפיות'], ...lists.pages.map((r) => [r.name, r.id, r.views]),
    [], ['מדינה', 'קוד', 'צפיות'], ...lists.countries.map((r) => [r.name, r.id, r.views])
  ]);
  const toggle = (set) => (id) => set((current) => (current === id ? null : id));
  const today = new Date().toLocaleDateString('en-CA');

  return (
    <main className="an" dir="rtl" lang="he">
      <header className="an-head">
        <button type="button" className="an-icon" onClick={onBack} aria-label="חזרה לאתר"><ArrowRight size={20} /></button>
        <h1>אנליטיקס</h1>
        {data && <span className={`an-live ${data.live ? 'is-on' : ''}`}><i />{data.live ? `${number(data.live)} באתר עכשיו` : 'אין מבקרים כרגע'}</span>}
        <span className="an-actions">
          <button type="button" className="an-icon" onClick={exportCsv} disabled={!data} aria-label="הורדה לאקסל" title="הורדה לאקסל"><Download size={18} /></button>
          <button type="button" className={`an-icon ${loading ? 'is-loading' : ''}`} onClick={load} aria-label="רענון" title="רענון"><RefreshCw size={18} /></button>
        </span>
      </header>

      <div className="an-filters">
        <Tabs label="טווח זמן" options={RANGES} value={timeframe} onChange={setTimeframe} />
        {country && <button type="button" className="an-chip" onClick={() => setCountry(null)} aria-label={`הסרת הסינון ${countryName(country)}`}>{countryName(country)}<X size={14} /></button>}
        {page && <button type="button" className="an-chip" onClick={() => setPage(null)} aria-label={`הסרת הסינון ${pageName(page)}`}>{pageName(page)}<X size={14} /></button>}
      </div>

      {timeframe === 'custom' && (
        <form className="an-dates" onSubmit={(e) => { e.preventDefault(); setDates({ ...draft }); }}>
          <label>מתאריך <input type="date" required max={draft.endDate || today} value={draft.startDate} onChange={(e) => setDraft({ ...draft, startDate: e.target.value })} /></label>
          <label>עד תאריך <input type="date" required min={draft.startDate} max={today} value={draft.endDate} onChange={(e) => setDraft({ ...draft, endDate: e.target.value })} /></label>
          <button type="submit">הצג</button>
        </form>
      )}

      {error && (
        <div className="an-error" role="alert"><AlertTriangle size={20} aria-hidden="true" /><span>{error}</span><button type="button" onClick={load}>נסה שוב</button></div>
      )}

      {!data ? (!error && <p className="an-empty" role="status">טוען נתונים…</p>) : (
        <div className={`an-body ${loading ? 'is-loading' : ''}`} aria-busy={loading}>
          <p className="an-summary">{summary(data)}</p>

          <section className="an-card an-trend">
            <div className="an-metrics" role="group" aria-label="בחירת הנתון שמוצג בגרף">
              {METRICS.map((m) => (
                <button key={m.key} type="button" aria-pressed={metricKey === m.key} onClick={() => setMetricKey(m.key)}>
                  <span>{m.label}</span>
                  <strong>{m.format(data.overview[m.key])}</strong>
                  {data.previous && <Delta now={data.overview[m.key]} before={data.previous[m.key]} />}
                  <small>{m.note}</small>
                </button>
              ))}
            </div>
            <div className="an-legend">
              <span><i />{data.range.days === 1 ? dayLabel(data.range.to) : `${dayLabel(data.range.from)} עד ${dayLabel(data.range.to)}`}</span>
              {data.previousSeries.length > 1 && <span><i className="is-past" />התקופה הקודמת</span>}
            </div>
            <TrendChart series={data.series} previous={data.previousSeries} metric={metric} bucket={data.range.bucket} />
            <details className="an-table">
              <summary>הצג כטבלה</summary>
              <div><table>
                <thead><tr><th>מתי</th>{METRICS.map((m) => <th key={m.key}>{m.label}</th>)}</tr></thead>
                <tbody>{[...data.series].reverse().map((d) => (
                  <tr key={d.t}><td>{longTime(d.t, data.range.bucket)}</td>{METRICS.map((m) => <td key={m.key}>{m.format(d[m.key])}</td>)}</tr>
                ))}</tbody>
              </table></div>
            </details>
          </section>

          <section className="an-card">
            <div className="an-card-head">
              <h2>מה קוראים</h2>
              <Tabs label="חלוקת הצפיות" options={[['pages', 'דפים'], ['mushrooms', 'פטריות'], ['langs', 'שפות']]} value={pagesView} onChange={setPagesView} />
            </div>
            <BarList key={pagesView} rows={lists[pagesView]} selected={page} onSelect={pagesView === 'langs' ? null : toggle(setPage)} />
          </section>

          <section className="an-card">
            <div className="an-card-head">
              <h2>מתי נכנסים</h2>
              <Tabs label="חלוקת הזמן" options={[['hours', 'שעות'], ['weekdays', 'ימים']]} value={timesView} onChange={setTimesView} />
            </div>
            <Columns rows={lists[timesView]} every={timesView === 'hours' ? 3 : 1} dir={timesView === 'hours' ? 'ltr' : 'rtl'} />
          </section>

          <section className="an-card an-geo">
            <div className="an-card-head"><h2>מאיפה נכנסים</h2></div>
            <WorldMap geo={data.geo} selected={country} onSelect={toggle(setCountry)} />
            <div><BarList rows={lists.countries} selected={country} onSelect={toggle(setCountry)} /></div>
          </section>

          {updatedAt && <p className="an-foot">עודכן ב-{updatedAt.toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' })}. מתעדכן לבד כל דקה.</p>}
        </div>
      )}
    </main>
  );
}
