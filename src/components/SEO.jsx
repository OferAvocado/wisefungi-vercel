import { useEffect } from 'react';
import { BASE_URL } from '../seo/site';

function upsert(selector, tag, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(tag);
    document.head.appendChild(el);
  }
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
}

// Keeps the head of the prerendered page in step with client-side navigation.
// It updates the tags the page came with instead of adding a second set.
export default function SEO({ meta }) {
  useEffect(() => {
    const url = BASE_URL + meta.path;
    document.title = meta.title;
    const named = { description: meta.description, 'twitter:card': 'summary_large_image', 'twitter:title': meta.title, 'twitter:description': meta.description, 'twitter:image': meta.image };
    for (const [name, content] of Object.entries(named)) upsert(`meta[name="${name}"]`, 'meta', { name, content });
    const og = { 'og:title': meta.title, 'og:description': meta.description, 'og:url': url, 'og:image': meta.image, 'og:locale': meta.locale };
    for (const [property, content] of Object.entries(og)) upsert(`meta[property="${property}"]`, 'meta', { property, content });
    upsert('link[rel="canonical"]', 'link', { rel: 'canonical', href: url });
    for (const [lang, href] of Object.entries({ ...meta.alternates, 'x-default': meta.alternates.en })) {
      upsert(`link[rel="alternate"][hreflang="${lang}"]`, 'link', { rel: 'alternate', hreflang: lang, href });
    }
    upsert('#ld-json', 'script', { id: 'ld-json', type: 'application/ld+json' }).textContent = JSON.stringify(meta.schema);
  }, [meta]);
  return null;
}
