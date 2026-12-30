import { sql } from '@vercel/postgres';
import { isAdminToken } from './_lib/auth.js';

const LANGS = 'he|en|es|ru|ar|fr|de|pt|it';
const DAY = 24 * 60 * 60 * 1000;
const PRESET_DAYS = { today: 1, '24h': 1, '7d': 7, '30d': 30, '90d': 90 };
const isDate = (v) => /^\d{4}-\d{2}-\d{2}$/.test(v || '') && !Number.isNaN(Date.parse(v));
const addDays = (date, n) => new Date(Date.parse(date) + n * DAY).toISOString().slice(0, 10);
const daysBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / DAY);

function validTimeZone(tz) {
  try {
    new Intl.DateTimeFormat('en', { timeZone: tz });
    return tz;
  } catch {
    return 'Asia/Jerusalem';
  }
}

// One page has one key in every language: "/" is home, "/mushroom/reishi" a mushroom page.
// Time on a page is capped at 30 minutes, so a tab left open does not distort the average.
// $1 time zone, $2 first day, $3 day after the last one, $4 how many days to look back, $5 country, $6 page
const EVENTS = `
  WITH raw AS (
    SELECT
      visitor_hash,
      LEAST(COALESCE(duration, 0), 1800) AS seconds,
      COALESCE(NULLIF(UPPER(country), 'UNKNOWN'), '') AS country,
      COALESCE(substring(path from '^/(${LANGS})(?:/|$)'), '') AS lang,
      '/' || trim(both '/' from regexp_replace(
        regexp_replace(split_part(path, '?', 1), '^/(${LANGS})(/|$)', '/'),
        '^/mushrooms?/([^/]+).*$', '/mushroom/\\1')) AS page,
      timestamp::timestamptz AT TIME ZONE $1 AS local_time
    FROM analytics_events
    WHERE timestamp >= (($2::date - $4::int)::timestamp AT TIME ZONE $1)
      AND timestamp < LEAST(($3::date - $4::int)::timestamp AT TIME ZONE $1, now() - make_interval(days => $4::int))
  ), e AS (
    SELECT * FROM raw
    WHERE ($5::text IS NULL OR country = $5) AND ($6::text IS NULL OR page = $6)
  )`;

const TOTALS = `
  COUNT(e.visitor_hash)::int AS views,
  COUNT(DISTINCT e.visitor_hash)::int AS visitors,
  COALESCE(ROUND(AVG(e.seconds)), 0)::int AS seconds`;

// Every hour, day or week of the range is returned, also when nobody visited. Weeks start on Sunday.
const SERIES = {
  hour: { step: '1 hour', trunc: (t) => `date_trunc('hour', ${t})` },
  day: { step: '1 day', trunc: (t) => `date_trunc('day', ${t})` },
  week: { step: '7 days', trunc: (t) => `date_trunc('week', ${t} + interval '1 day') - interval '1 day'` }
};
const seriesQuery = ({ step, trunc }) => `${EVENTS},
  buckets AS (
    SELECT generate_series(
      ${trunc('($2::date - $4::int)::timestamp')},
      LEAST(($3::date - $4::int)::timestamp - interval '1 second', (now() - make_interval(days => $4::int)) AT TIME ZONE $1),
      interval '${step}') AS t
  )
  SELECT to_char(t, 'YYYY-MM-DD"T"HH24:MI') AS t, ${TOTALS}
  FROM buckets LEFT JOIN e ON ${trunc('e.local_time')} = t
  GROUP BY t ORDER BY t`;

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');

  if (req.method !== 'GET') return res.status(405).end();
  if (!isAdminToken(req.headers.authorization || '')) {
    return res.status(401).json({ error: 'Unauthorized admin access' });
  }

  try {
    const { timeframe = '7d', startDate, endDate, country, page } = req.query;
    const tz = validTimeZone(req.query.tz || 'Asia/Jerusalem');
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: tz }).format(new Date());

    let from;
    let to = today;
    if (timeframe === 'custom') {
      if (!isDate(startDate) || !isDate(endDate) || startDate > endDate) {
        return res.status(400).json({ error: 'Invalid date range' });
      }
      from = startDate;
      to = endDate < today ? endDate : today;
      if (from > to) return res.status(400).json({ error: 'The range is in the future' });
    } else if (timeframe === 'ytd') {
      from = `${today.slice(0, 4)}-01-01`;
    } else if (timeframe === 'all') {
      const first = await sql.query(
        `SELECT to_char(MIN(timestamp::timestamptz) AT TIME ZONE $1, 'YYYY-MM-DD') AS day FROM analytics_events`, [tz]);
      from = first.rows[0]?.day || today;
    } else {
      from = addDays(today, 1 - (PRESET_DAYS[timeframe] || 7));
    }

    const days = daysBetween(from, to) + 1;
    const bucket = days <= 2 ? 'hour' : days <= 120 ? 'day' : 'week';
    const args = (back) => [tz, from, addDays(to, 1), back, country || null, page || null];
    const query = async (text, back = 0) => (await sql.query(text, args(back))).rows;
    // "All" has nothing before it to compare with.
    const compare = timeframe !== 'all';

    const [overview, previous, series, previousSeries, pages, geo, times, live] = await Promise.all([
      query(`${EVENTS} SELECT ${TOTALS} FROM e`),
      compare ? query(`${EVENTS} SELECT ${TOTALS} FROM e`, days) : [],
      query(seriesQuery(SERIES[bucket])),
      compare && bucket !== 'week' ? query(seriesQuery(SERIES[bucket]), days) : [],
      query(`${EVENTS} SELECT page, lang, ${TOTALS} FROM e GROUP BY page, lang ORDER BY views DESC LIMIT 1000`),
      query(`${EVENTS} SELECT country, ${TOTALS} FROM e GROUP BY country ORDER BY views DESC`),
      query(`${EVENTS} SELECT EXTRACT(DOW FROM local_time)::int AS weekday, EXTRACT(HOUR FROM local_time)::int AS hour,
             COUNT(*)::int AS views FROM e GROUP BY 1, 2`),
      // An open page reports every 10 seconds, so a visitor heard from in the last minute is here now.
      sql.query(`SELECT COUNT(DISTINCT visitor_hash)::int AS visitors FROM analytics_events
             WHERE timestamp > now() - interval '6 hours'
               AND timestamp + make_interval(secs => COALESCE(duration, 0)) > now() - interval '60 seconds'`).then((r) => r.rows)
    ]);

    res.status(200).json({
      range: { from, to, days, bucket },
      overview: overview[0],
      previous: previous[0] || null,
      series,
      previousSeries,
      pages,
      geo,
      times,
      live: live[0]?.visitors || 0
    });
  } catch (error) {
    console.error('Analytics admin error:', error);
    res.status(500).json({ error: 'Failed to load analytics' });
  }
}
