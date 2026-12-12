/**
 * The words of the home page, the Pro page and the footer. They are edited in Velocity CMS, on the
 * single page "Velocity UI site" of the main deployvelocity.com CMS, and read as the site is built
 * (src/content.config.ts). `src/data/words.json` holds the site's own words, which stand wherever
 * the CMS has nothing (no database, an empty field); the CMS's seed is a copy of it
 * (velocity-marketing, cms/seed/ui-site.json).
 */
import { getCollection } from 'astro:content';
import { filled, mergeWords } from './words-merge';
import { components } from './docs';
import { proBlocks } from './pro';

import type { Words } from './words-merge';
export type { Words, Fact } from './words-merge';

let read: Promise<Words> | undefined;

/** The site's words, from the CMS where it says something, with every name in braces filled. */
export function getWords(): Promise<Words> {
  read ??= (async () => {
    const [entry] = await getCollection('cms');
    const words = mergeWords(entry?.data);
    return filled(words, {
      components: components.length,
      react: components.filter((c) => c.react).length,
      proBlocks: proBlocks.length,
      price: words.proPrice,
    });
  })();
  return read;
}
