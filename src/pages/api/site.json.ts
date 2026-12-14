/**
 * What the main deployvelocity.com site needs to draw this site's home and Pro pages (they are
 * Pages of its CMS, shown here through a rewrite in vercel.json): the counts, the groups of
 * components, the Pro blocks and how many shader backdrops Pro has. Built with the site, so it always matches the registry.
 */
import type { APIRoute } from 'astro';
import { CLI, UI_REPO, components, grouped } from '@/lib/site/docs';
import { PRO_ORIGIN, proBackdrops, proBlocks } from '@/lib/site/pro';

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify({
      cli: CLI,
      github: UI_REPO,
      proOrigin: PRO_ORIGIN,
      components: components.length,
      react: components.filter((c) => c.react).length,
      groups: grouped.map((g) => ({ label: g.label, first: g.components[0]?.name, count: g.components.length, titles: g.components.map((c) => c.title) })),
      backdrops: proBackdrops.length,
      proBlocks: proBlocks.map((b) => ({ name: b.name, title: b.title, motion: b.motion })),
    }),
    { headers: { 'content-type': 'application/json; charset=utf-8' } },
  );
