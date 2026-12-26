import { createHash, timingSafeEqual } from 'crypto';

const digest = (value) => createHash('sha256').update(value).digest();

// Admin requests are refused unless ADMIN_TOKEN is configured on the server.
// Never add a fallback value here: this repository is public.
export function isAdminToken(candidate) {
  const expected = process.env.ADMIN_TOKEN;
  if (!expected || typeof candidate !== 'string' || !candidate) return false;
  return timingSafeEqual(digest(candidate), digest(expected));
}
