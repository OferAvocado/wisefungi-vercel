import { NAMES, GUIDES, LANG_LABELS } from '../../seo/site';

const regionNames = new Intl.DisplayNames(['he'], { type: 'region' });

export const number = (n) => Math.round(n).toLocaleString('he-IL');

export function duration(seconds) {
  const s = Math.round(seconds);
  if (s < 60) return `${s} שנ׳`;
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} דק׳`;
}

export function countryName(code) {
  if (!code) return 'לא ידוע';
  try {
    return regionNames.of(code);
  } catch {
    return code;
  }
}

export const langName = (lang) => LANG_LABELS[lang] || 'ללא שפה';

export function pageName(page) {
  const [section, id] = page.split('/').filter(Boolean);
  if (!section) return 'דף הבית';
  if (section === 'mushroom') return NAMES.he[id] || id;
  if (section === 'guides') return id ? GUIDES[id]?.he || `מדריך: ${id}` : 'מדריכים';
  if (section === 'about') return 'אודות';
  if (section === 'interactions') return 'אינטראקציות';
  return page;
}

export const pageKind = (page) =>
  page.startsWith('/mushroom/') ? 'פטרייה' : page.startsWith('/guides/') ? 'מדריך' : '';

// The server sends local times without a zone ("2026-12-30T14:00"). They are read as UTC and shown as UTC,
// so the browser does not move them.
const show = (t, options) => new Date(`${t}:00Z`).toLocaleString('he-IL', { timeZone: 'UTC', ...options });
export const shortTime = (t, bucket) =>
  bucket === 'hour' ? t.slice(11) : show(t, { day: 'numeric', month: 'numeric' });
export const longTime = (t, bucket) => {
  if (bucket === 'hour') return `${show(t, { weekday: 'long', day: 'numeric', month: 'long' })}, ${t.slice(11)}`;
  const day = show(t, { weekday: 'long', day: 'numeric', month: 'long' });
  return bucket === 'week' ? `השבוע שמתחיל ב${show(t, { day: 'numeric', month: 'long' })}` : day;
};
export const dayLabel = (date) => show(`${date}T00:00`, { day: 'numeric', month: 'long', year: 'numeric' });

// Round axis steps, never a fraction of a visit.
export function ticks(max, isTime) {
  const steps = isTime
    ? [5, 10, 15, 30, 60, 120, 300, 600, 900, 1800]
    : [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 2500, 5000, 10000, 20000, 50000, 100000];
  const step = steps.find((s) => max / s <= 4) || Math.ceil(max / 4);
  const top = Math.max(1, Math.ceil(max / step));
  return Array.from({ length: top + 1 }, (_, i) => i * step);
}

// Text that starts like a formula is quoted: page addresses come from visitors, and Excel would run them.
const cell = (value) => {
  const text = String(value ?? '');
  return `"${(/^[=+\-@\t\r]/.test(text) ? `'${text}` : text).replaceAll('"', '""')}"`;
};
export function downloadCsv(name, rows) {
  const blob = new Blob(['\ufeff' + rows.map((r) => r.map(cell).join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = Object.assign(document.createElement('a'), { href: url, download: name });
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
