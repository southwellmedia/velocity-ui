/**
 * The words of the home page, the Pro page and the footer. They are edited in Velocity CMS, on the
 * single page "Velocity UI site" of the main deployvelocity.com editor, which serves what is
 * published there at https://deployvelocity.com/api/ui-site.json (cached at its CDN and cleared on
 * every publish). The home and Pro pages are drawn on demand and read it each time their CDN copy
 * runs out (a minute); every other page reads it as the site is built. `src/data/words.json` holds
 * the site's own words, which stand wherever the CMS says nothing or can't be reached; the CMS's
 * seed is a copy of it (velocity-marketing, cms/seed/ui-site.json).
 */
import { filled, mergeWords } from './words-merge';
import { components } from './docs';
import { proBlocks } from './pro';

import type { Words } from './words-merge';
export type { Words, Fact } from './words-merge';

/** Where the published words are. VELOCITY_UI_WORDS_URL points elsewhere for a test; "off" reads nothing. */
const WORDS_URL = process.env.VELOCITY_UI_WORDS_URL ?? 'https://deployvelocity.com/api/ui-site.json';
/** How long one server keeps what it read, so a build or a busy minute asks once. */
const KEEP_MS = 30_000;

let kept: { at: number; words: Promise<Words> } | undefined;

async function fromCms(): Promise<Record<string, unknown> | undefined> {
  if (WORDS_URL === 'off') return undefined;
  try {
    const res = await fetch(WORDS_URL, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(3000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data: unknown = await res.json();
    return data && typeof data === 'object' && !Array.isArray(data) ? (data as Record<string, unknown>) : undefined;
  } catch (error) {
    console.warn(`[velocity-ui] Velocity CMS could not be read, so the site's own words are used: ${error instanceof Error ? error.message : String(error)}`);
    return undefined;
  }
}

/** The site's words, from the CMS where it says something, with every name in braces filled. */
export function getWords(): Promise<Words> {
  if (kept && Date.now() - kept.at < KEEP_MS) return kept.words;
  const words = fromCms().then((cms) => {
    const merged = mergeWords(cms);
    return filled(merged, {
      components: components.length,
      react: components.filter((c) => c.react).length,
      proBlocks: proBlocks.length,
      price: merged.proPrice,
    });
  });
  kept = { at: Date.now(), words };
  return words;
}

/** For a page drawn on demand: kept by the CDN a minute, then served stale while it is drawn again. */
export const LIVE_CACHE = 'public, max-age=0, s-maxage=60, stale-while-revalidate=86400';
