// Guide texts of the languages that are translated in code.
import fs from 'node:fs';

const load = (lang) => JSON.parse(fs.readFileSync(new URL(`./${lang}.json`, import.meta.url), 'utf8'));
export const EXTRA_GUIDES = Object.fromEntries(['ar', 'fr', 'de', 'pt', 'it'].map((l) => [l, load(l)]));
