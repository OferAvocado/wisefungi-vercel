// Whether this device was on the site before the current page load.
// Must be imported before anything else in main.jsx: the app itself writes to
// localStorage while it renders, so later on every visitor would look like a returning one.
// This only decides if the notice is shown. It is not consent: a visitor who never
// pressed a button still has no wisefungi_cookie_consent value.
const VISITED_KEY = 'wisefungi_visited';
const RENEW_AFTER = 30 * 24 * 60 * 60 * 1000;

// Set by api/visited.js. Safari erases localStorage after 7 days without use, but not this.
const cookieDate = Number(/(?:^|;\s*)wf_visited=(\d+)/.exec(document.cookie)?.[1]) || 0;

export const visitedBefore = cookieDate > 0 || [
  VISITED_KEY,
  'wisefungi_cookie_consent',
  'acc_version' // left by visits from before VISITED_KEY existed
].some((key) => localStorage.getItem(key) !== null);

localStorage.setItem(VISITED_KEY, '1');
if (Date.now() - cookieDate > RENEW_AFTER) fetch('/api/visited', { method: 'POST', keepalive: true }).catch(() => {});
