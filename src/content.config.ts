/**
 * The site's words from Velocity CMS: the single page "Velocity UI site" of the main
 * deployvelocity.com CMS (southwellmedia/velocity-marketing, cms/ui-model.mjs), read as the site
 * is built. Without VELOCITY_CMS_DATABASE_URL (a local build, a pull request) nothing is read and
 * the site uses its own words (src/lib/site/words.ts).
 */
import { defineCollection } from 'astro:content';
import type { Loader } from 'astro/loaders';
import { z } from 'astro/zod';
import { cmsLoader } from '@velocity-astro/cms-astro';

const none: Loader = { name: 'velocity-ui-no-cms', load: async ({ store }) => store.clear() };

/** The CMS's loader, but a CMS that cannot be read (or has no such page yet) never stops a deploy. */
function fromCms(): Loader {
  const cms = cmsLoader({ type: 'ui-site' });
  return {
    name: 'velocity-ui-cms',
    load: async (context) => {
      try {
        await cms.load(context);
      } catch (error) {
        context.logger.warn(`Velocity CMS could not be read, so the site's own words are used: ${error instanceof Error ? error.message : String(error)}`);
        context.store.clear();
      }
    },
  };
}

export const collections = {
  cms: defineCollection({
    loader: process.env.VELOCITY_CMS_DATABASE_URL ? fromCms() : none,
    schema: z.record(z.string(), z.unknown()),
  }),
};
