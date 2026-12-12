import { describe, expect, it } from 'vitest';
import ownWords from '@/data/words.json';
import { fill, filled, mergeWords } from '@/lib/site/words-merge';

describe('words from the CMS', () => {
  it('keeps the site\'s own words without the CMS', () => {
    expect(mergeWords(undefined)).toBe(ownWords);
  });

  it('takes what the CMS says and keeps ours where it is empty', () => {
    const words = mergeWords({ heroTitle: 'New heading', heroLead: '  ', proPageIncluded: [], unknown: 'x' });
    expect(words.heroTitle).toBe('New heading');
    expect(words.heroLead).toBe(ownWords.heroLead);
    expect(words.proPageIncluded).toEqual(ownWords.proPageIncluded);
    expect('unknown' in words).toBe(false);
  });

  it('takes cards only with a picture the site draws and a title', () => {
    const words = mergeWords({ facts: [{ visual: 'copy', title: 'A', text: 'B' }, { visual: 'nope', title: 'C' }, { visual: 'react', title: '' }] });
    expect(words.facts).toEqual([{ visual: 'copy', icon: 'check', title: 'A', text: 'B' }]);
  });

  it('fills names in braces and leaves unknown ones', () => {
    expect(fill('{components} parts, {nope}', { components: 72 })).toBe('72 parts, {nope}');
    expect(filled({ a: ['{price}'] }, { price: '$79' })).toEqual({ a: ['$79'] });
  });
});
