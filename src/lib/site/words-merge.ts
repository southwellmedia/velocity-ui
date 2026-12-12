/** How the CMS's words are laid over the site's own and their names in braces filled (no Astro imports, so it is unit tested). */
import ownWords from '@/data/words.json';

export type Words = typeof ownWords;
export type Fact = Words['facts'][number];
export const VISUALS = ['copy', 'a11y', 'i18n', 'tokens', 'react', 'sections'] as const;

const isText = (value: unknown): value is string => typeof value === 'string' && value.trim() !== '';

/** What the CMS says, field by field over the site's own words. A field the CMS leaves empty keeps ours. */
export function mergeWords(cms: Record<string, unknown> | undefined, own: Words = ownWords): Words {
  if (!cms) return own;
  const words: Record<string, unknown> = { ...own };
  for (const [key, mine] of Object.entries(own)) {
    const theirs = cms[key];
    if (typeof mine === 'string') {
      if (isText(theirs)) words[key] = theirs;
    } else if (key === 'facts') {
      const facts = Array.isArray(theirs)
        ? theirs.filter((f): f is Fact => !!f && typeof f === 'object' && isText((f as Fact).title) && (VISUALS as readonly string[]).includes((f as Fact).visual))
            .map((f) => ({ visual: f.visual, icon: isText(f.icon) ? f.icon : 'check', title: f.title, text: isText(f.text) ? f.text : '' }))
        : [];
      if (facts.length > 0) words[key] = facts;
    } else if (Array.isArray(theirs)) {
      const items = theirs.filter(isText);
      if (items.length > 0) words[key] = items;
    }
  }
  return words as Words;
}

/** Fills the names in braces: {components}, {react}, {proBlocks}, {price}. An unknown name is left as written. */
export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (whole, name: string) => (name in values ? String(values[name]) : whole));
}

export function filled<T>(value: T, values: Record<string, string | number>): T {
  if (typeof value === 'string') return fill(value, values) as T;
  if (Array.isArray(value)) return value.map((v) => filled(v, values)) as T;
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, filled(v, values)])) as T;
  return value;
}
