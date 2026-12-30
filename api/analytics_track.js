import { sql } from '@vercel/postgres';
import crypto from 'crypto';
import { isAdminToken } from './_lib/auth.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).end(); // Method Not Allowed
  }

  try {
    const { id, path } = req.body || {};
    const duration = Math.min(Math.max(Math.round(Number(req.body?.duration)) || 0, 0), 86400);
    if (!path || !id) {
      return res.status(400).end();
    }

    // 1. Server-side Exclusion: Immediately ignore tracking for any admin requests
    const authHeader = req.headers.authorization || '';
    const adminIgnoreHeader = req.headers['x-admin-ignore'];

    if (
      path.includes('/admin') ||
      isAdminToken(authHeader) ||
      adminIgnoreHeader === 'true'
    ) {
      return res.status(204).end(); // Silent ignore for admin activity
    }

    // Extract headers (Vercel specific)
    const ip = req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || 'unknown';
    const country = req.headers['x-vercel-ip-country'] || 'Unknown';
    const userAgent = req.headers['user-agent'] || 'unknown';
    
    // Ignore bots
    if (/bot|crawler|spider|crawling/i.test(userAgent)) {
      return res.status(204).end(); // Silent ignore
    }

    // Privacy-focused daily hash
    const dateSalt = new Date().toISOString().split('T')[0];
    const visitorHash = crypto
      .createHash('sha256')
      .update(`${ip}-${userAgent}-${dateSalt}-wise-fungi`)
      .digest('hex');

    // Fire & Forget Insertion
    await sql`
      INSERT INTO analytics_events (id, event_type, path, country, visitor_hash, duration)
      VALUES (${id}, 'page_view', ${path}, ${country}, ${visitorHash}, ${duration})
      ON CONFLICT (id) DO UPDATE SET duration = EXCLUDED.duration
    `;

    return res.status(204).end(); // 204 No Content
  } catch (error) {
    // Fail silently so we don't break the client
    console.error('Analytics tracking error:', error);
    return res.status(204).end();
  }
}
