// @ts-check
import { readFileSync } from 'node:fs';
import { defineConfig, fontProviders } from 'astro/config';
import react from '@astrojs/react';
import node from '@astrojs/node';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/** An installed @fontsource-variable package, self-hosted through the Fonts API (no network at build time). */
function fontsourceVariable({ name, pkg, cssVariable, weight, fallbacks }) {
  const dir = `./node_modules/@fontsource-variable/${pkg}`;
  const css = readFileSync(`${dir}/index.css`, 'utf8');
  const faces = [...css.matchAll(/url\(\.\/files\/([^)]+\.woff2)\)[\s\S]*?unicode-range:\s*([^;]+);/g)]
    .map(([, file, range]) => ({ file, range }))
    .filter(({ file }) => file.includes('-latin-') && !file.includes('italic'));
  return {
    provider: fontProviders.local(),
    name,
    cssVariable,
    fallbacks,
    options: {
      variants: faces.map(({ file, range }) => ({
        src: [`${dir}/files/${file}`],
        weight,
        style: 'normal',
        unicodeRange: range.split(',').map((r) => r.trim()),
      })),
    },
  };
}

export default defineConfig({
  site: 'https://ui.deployvelocity.com',
  trailingSlash: 'always',
  // Every page is built ahead of time except the home and Pro pages, which are drawn on demand so
  // what is published in Velocity CMS shows within a minute (src/lib/site/words.ts).
  // Vercel's adapter on Vercel; Node's anywhere else, so `astro preview` (the e2e tests) works.
  adapter: process.env.VERCEL ? vercel() : node({ mode: 'standalone' }),
  integrations: [react(), sitemap({
      filter: (page) => !page.includes('/preview/'),
      // Drawn on demand, so the sitemap doesn't find them by itself.
      customPages: ['https://ui.deployvelocity.com/', 'https://ui.deployvelocity.com/pro/'],
    })],
  vite: { plugins: [tailwindcss()] },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  fonts: [
    fontsourceVariable({ name: 'Geist', pkg: 'geist', cssVariable: '--font-geist', weight: '100 900', fallbacks: ['sans-serif'] }),
    fontsourceVariable({ name: 'Geist Mono', pkg: 'geist-mono', cssVariable: '--font-geist-mono', weight: '100 900', fallbacks: ['monospace'] }),
  ],
});
