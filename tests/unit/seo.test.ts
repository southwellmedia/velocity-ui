/** What each page tells search engines: titles that fit and say Astro, descriptions that end on a sentence. */
import { describe, expect, it } from 'vitest';
import data from '../../src/data/registry.json';
import { proBlocks } from '../../src/lib/site/pro';
import { DESCRIPTION_LIMIT, TITLE_LIMIT, componentTitle, proTitle, searchDescription, spaced } from '../../src/lib/site/seo';

const components = data.components as { title: string; description: string }[];

describe('titles', () => {
  it('spaces code names into words', () => {
    expect(spaced('AlertDialog')).toBe('Alert Dialog');
    expect(spaced('NpmCopyButton')).toBe('npm Copy Button');
  });

  it('gives every component a title that fits and says Astro', () => {
    const titles = components.map((c) => componentTitle(c.title));
    expect(titles.filter((t) => t.length > TITLE_LIMIT)).toEqual([]);
    expect(titles.filter((t) => !t.includes('Astro'))).toEqual([]);
    expect(componentTitle('AlertDialog')).toBe('Alert Dialog Component for Astro · Velocity UI');
  });

  it('gives every Pro block a title that fits and says Astro', () => {
    const titles = proBlocks.map((b) => proTitle(b.title));
    expect(titles.filter((t) => t.length > TITLE_LIMIT)).toEqual([]);
    expect(titles.filter((t) => !t.includes('Astro'))).toEqual([]);
    expect(proTitle('Hero: Eclipse')).toBe('Eclipse Hero Section for Astro · Velocity UI Pro');
  });
});

describe('descriptions', () => {
  it('leaves a short one alone', () => {
    expect(searchDescription('One sentence.')).toBe('One sentence.');
  });

  it('keeps the sentences that fit', () => {
    const text = `${'a'.repeat(100)}. ${'b'.repeat(100)}.`;
    expect(searchDescription(text)).toBe(`${'a'.repeat(100)}.`);
  });

  it('closes a long first sentence at a clause, never inside brackets', () => {
    const text = `Opens a panel (left, right, bottom), with ${'words '.repeat(15)}and then, a long tail of ${'more '.repeat(15)}words.`;
    const out = searchDescription(text);
    expect(out.length).toBeLessThanOrEqual(DESCRIPTION_LIMIT);
    expect(out.endsWith('.')).toBe(true);
    expect(out).not.toMatch(/\([^)]*$/);
  });

  it('fits every component and Pro block', () => {
    const all = [...components.map((c) => c.description), ...proBlocks.map((b) => b.description)].map((d) => searchDescription(d));
    expect(all.filter((d) => d.length > DESCRIPTION_LIMIT)).toEqual([]);
    expect(all.filter((d) => !/[.!?…]$/.test(d))).toEqual([]);
  });
});
