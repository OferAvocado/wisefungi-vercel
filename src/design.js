// The site's design as it is saved from the admin design editor: colors, and styles of the
// elements in TARGETS. Turned into CSS here, for every visitor and for the editor's preview.
// Sizes are kept separately for computers and phones. Colors are the same on both.
//
// { theme: { background, accent, text, muted },
//   mushrooms: { reishi: { top, bottom, text } },
//   styles: { 'card-title': { all: { color }, desktop: { fontSize }, phone: { fontSize } },
//             'card-title@reishi': { ... } } }          one mushroom only
export const DESIGN_KEY = 'design_v2';
// The design editor shows the site in a frame of this name, and sends it the design to draw.
export const PREVIEW_NAME = 'wf-design-preview';
export const PREVIEW_MESSAGE = 'wf-design';
export const PREVIEW_READY = 'wf-design-ready';
const PHONE = '(max-width: 768px)';
const DESKTOP = '(min-width: 769px)';

// `per`: where the class of the mushroom is, for a style of one mushroom only.
export const TARGETS = {
  header: { sel: '.header' },
  'hero-title': { sel: '.hero-title' },
  'hero-subtitle': { sel: '.hero-subtitle' },
  search: { sel: '.hero-search-star' },
  card: { sel: '.bento-card', per: 'self' },
  'card-image': { sel: '.card-thumb-wrapper', per: '.bento-card' },
  'card-title': { sel: '.card-title', per: '.bento-card' },
  'card-subtitle': { sel: '.card-subtitle', per: '.bento-card' },
  'review-button': { sel: '.add-review-btn' },
  'reviews-title': { sel: '.reviews-header-title' },
  'review-card': { sel: '.review-card' },
  'review-text': { sel: '.review-text' },
  footer: { sel: '.footer' },
  'page-image': { sel: '.modal-image-container', per: '.modal-content' },
  'page-title': { sel: '.modal-title', per: '.modal-content' },
  'page-latin': { sel: '.modal-scientific', per: '.modal-content' },
  'page-tab': { sel: '.tab-btn', per: '.modal-content' },
  'page-section': { sel: '.detail-section', per: '.modal-content' },
  'page-label': { sel: '.detail-label', per: '.modal-content' },
  'page-text': { sel: '.modal-description', per: '.modal-content' },
  'page-tag': { sel: '.condition-tag', per: '.modal-content' }
};

const color = (v) => (/^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(v) ? v : null);
const number = (min, max) => (v) => (typeof v === 'number' && v >= min && v <= max ? v : null);
const oneOf = (...list) => (v) => (list.includes(v) ? v : null);
// rem, so that the larger text of the accessibility menu still works.
const rem = (v) => `${v / 16}rem`;

// property: [check, where it is kept, CSS]
export const PROPS = {
  color: [color, 'all', (v) => `color:${v}`],
  background: [color, 'all', (v) => `background:${v}`],
  borderColor: [color, 'all', (v) => `border-color:${v}`],
  borderWidth: [number(0, 12), 'all', (v) => `border-width:${v}px!important;border-style:solid`],
  radius: [number(0, 80), 'all', (v) => `border-radius:${v}px`],
  weight: [oneOf(400, 500, 600, 700, 800, 900), 'all', (v) => `font-weight:${v}`],
  align: [oneOf('start', 'center', 'end'), 'all', (v) => `text-align:${v}`],
  opacity: [number(0.1, 1), 'all', (v) => `opacity:${v}`],
  fontSize: [number(10, 140), 'size', (v) => `font-size:${rem(v)}`],
  lineHeight: [number(0.9, 2.6), 'size', (v) => `line-height:${v}`],
  padding: [number(0, 120), 'size', (v) => `padding:${rem(v)}`],
  spaceAbove: [number(0, 160), 'size', (v) => `margin-top:${rem(v)}`],
  spaceBelow: [number(0, 160), 'size', (v) => `margin-bottom:${rem(v)}`]
};
const THEME = { background: '--bg-primary', accent: '--accent-primary', text: '--text-primary', muted: '--text-secondary' };
const MUSHROOM = { top: '--mush-top', bottom: '--mush-bottom', text: '--mush-text' };
const SLUG = /^[a-z0-9_]{1,40}$/;

const pick = (from, keys) => Object.fromEntries(Object.keys(keys).filter((k) => color(from?.[k])).map((k) => [k, from[k]]));

// Keeps only what this file knows how to draw. The server saves nothing else.
export function cleanDesign(value) {
  let d = value;
  if (typeof d === 'string') { try { d = JSON.parse(d); } catch { d = null; } }
  const out = { theme: pick(d?.theme, THEME), mushrooms: {}, styles: {} };
  for (const [slug, colors] of Object.entries(d?.mushrooms || {})) {
    const kept = pick(colors, MUSHROOM);
    if (SLUG.test(slug) && Object.keys(kept).length) out.mushrooms[slug] = kept;
  }
  for (const [key, parts] of Object.entries(d?.styles || {})) {
    const [id, slug] = key.split('@');
    if (!Object.hasOwn(TARGETS, id) || (slug !== undefined && !(TARGETS[id].per && SLUG.test(slug)))) continue;
    const kept = {};
    for (const part of ['all', 'desktop', 'phone']) {
      const props = Object.entries(parts?.[part] || {}).filter(([p, v]) =>
        Object.hasOwn(PROPS, p) && (PROPS[p][1] === 'all') === (part === 'all') && PROPS[p][0](v) !== null);
      if (props.length) kept[part] = Object.fromEntries(props);
    }
    if (Object.keys(kept).length) out.styles[key] = kept;
  }
  return out;
}

export function selectorOf(key) {
  const [id, slug] = key.split('@');
  const { sel, per } = TARGETS[id];
  if (!slug) return sel;
  return per === 'self' ? `${sel}.${slug}` : `${per}.${slug} ${sel}`;
}

// Words inside these have colors and weights of their own in App.css.
const DEEP = ['hero-title', 'hero-subtitle', 'card-title', 'card-subtitle', 'page-text', 'page-label', 'page-tag', 'page-tab', 'review-button', 'footer'];
// A long name shrinks by itself to fit: only its full size is changed.
const FITTED = ['card-title', 'page-title'];

function rules(key, props) {
  const id = key.split('@')[0];
  const sel = `body:not(.acc-high-contrast) #root ${selectorOf(key)}`;
  const line = ([p, v]) => (p === 'fontSize' && FITTED.includes(id)
    ? `font-size:min(${rem(v)},calc(100cqi / (var(--name-width,1) * var(--name-fit,1))))`
    : PROPS[p][2](v));
  const block = (at, list) => (list.length ? `${at}{${list.map((x) => `${x}!important`).join(';')}}` : '');
  const inner = ['color', 'weight'].filter((p) => p in props && !(p === 'weight' && id === 'page-text')).map((p) => line([p, props[p]]));
  let out = block(sel, Object.entries(props).map(line));
  if (DEEP.includes(id)) out += block(`${sel} *`, inner);
  if (id === 'card-subtitle' && props.fontSize) out += `${sel} b{font-size:1em!important}${sel} span{font-size:.88em!important}`;
  return out;
}

export function designCss(value) {
  const d = cleanDesign(value);
  let css = '';
  const vars = (map, from) => Object.entries(from).map(([k, v]) => `${map[k]}:${v}`).join(';');
  if (Object.keys(d.theme).length) {
    css += `body:not(.acc-high-contrast){${vars(THEME, d.theme)}}`;
    if (d.theme.background) css += `html:has(body:not(.acc-high-contrast)),body:not(.acc-high-contrast){background-color:${d.theme.background}!important}`;
  }
  for (const [slug, colors] of Object.entries(d.mushrooms)) {
    const at = 'body:not(.acc-high-contrast) #root';
    css += `${at} .${slug}{${vars(MUSHROOM, colors)}}`;
    if (colors.top || colors.bottom) css += `${at} .modal-overlay.${slug}{background:linear-gradient(180deg,var(--mush-top),var(--mush-bottom))!important}`;
    if (colors.text) css += `${at} .${slug} :is(.card-title,.card-subtitle,.card-subtitle *,.modal-title,.modal-scientific){color:${colors.text}!important}`;
  }
  // A style of one mushroom comes after the style of all of them.
  const keys = Object.keys(d.styles).sort((a, b) => a.includes('@') - b.includes('@'));
  for (const key of keys) {
    const { all, desktop, phone } = d.styles[key];
    if (all) css += rules(key, all);
    if (desktop) css += `@media ${DESKTOP}{${rules(key, desktop)}}`;
    if (phone) css += `@media ${PHONE}{${rules(key, phone)}}`;
  }
  return css;
}
