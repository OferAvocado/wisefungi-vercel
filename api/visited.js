// Remembers for a year that this device was on the site (see src/cookieNotice.js).
// The cookie has to come from the server: Safari deletes everything a page's own
// script stores after 7 days without use. It holds only the date, nothing that identifies the visitor.
export default function handler(req, res) {
  res.setHeader('Set-Cookie', `wf_visited=${Date.now()}; Path=/; Max-Age=31536000; Secure; SameSite=Lax`);
  res.setHeader('Cache-Control', 'no-store');
  res.status(204).end();
}
