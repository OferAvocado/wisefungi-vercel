// Whether this device was on the site before the current page load.
// Must be imported before anything else in main.jsx: the app itself writes to
// localStorage while it renders, so later on every visitor would look like a returning one.
// This only decides if the notice is shown. It is not consent: a visitor who never
// pressed a button still has no wisefungi_cookie_consent value.
const VISITED_KEY = 'wisefungi_visited';

export const visitedBefore = [
  VISITED_KEY,
  'wisefungi_cookie_consent',
  'acc_version' // left by visits from before VISITED_KEY existed
].some((key) => localStorage.getItem(key) !== null);

localStorage.setItem(VISITED_KEY, '1');
