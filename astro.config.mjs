// @ts-check
import { readFileSync } from 'node:fs';
import { defineConfig, fontProviders } from 'astro/config';
import react from '@astrojs/react';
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
  // Served at deployvelocity.com/ui/ (the main site rewrites /ui/... here), so every page, file
  // and asset lives under /ui/, in dist/ui/ too: this project's own address serves the same paths.
  site: 'https://deployvelocity.com',
  base: '/ui',
  outDir: './dist/ui',
  trailingSlash: 'always',
  // The home and Pro pages (/ui/, /ui/pro/) are the main site's, and in its sitemap.
  integrations: [react(), sitemap({ filter: (page) => !page.includes('/preview/') && !page.includes('/embed/') && !page.includes('/pro/thanks/') })],
  vite: { plugins: [tailwindcss()] },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  fonts: [
    fontsourceVariable({ name: 'Geist', pkg: 'geist', cssVariable: '--font-geist', weight: '100 900', fallbacks: ['sans-serif'] }),
    fontsourceVariable({ name: 'Geist Mono', pkg: 'geist-mono', cssVariable: '--font-geist-mono', weight: '100 900', fallbacks: ['monospace'] }),
  ],
});
