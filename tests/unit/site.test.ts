/**
 * The synced registry data and the previews made from it: every component
 * has a page and a preview, and previews lead nowhere outside the site.
 */
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import data from '../../src/data/registry.json';
import { GROUPS } from '../../src/lib/site/docs';
// @ts-expect-error -- plain JS script
import { previewSource } from '../../scripts/sync.mjs';

const root = path.resolve(__dirname, '../..');
const components = data.components as { name: string; group: string; files: string[] }[];

describe('synced registry', () => {
  it('has components', () => {
    expect(components.length).toBeGreaterThan(50);
  });

  it('puts every component in a group of the side column', () => {
    const groups = new Set<string>(GROUPS.map((g) => g.id));
    expect(components.filter((c) => !groups.has(c.group)).map((c) => c.name)).toEqual([]);
  });

  it('has every file it lists', () => {
    const missing = components.flatMap((c) => c.files).filter((f) => !fs.existsSync(path.join(root, f)));
    expect(missing).toEqual([]);
  });

  it('has a preview for every component', () => {
    const missing = components.filter(
      (c) =>
        !fs.existsSync(path.join(root, 'src/previews', `${c.name}.astro`)) &&
        !fs.existsSync(path.join(root, 'src/previews/custom', `${c.name}.astro`)),
    );
    expect(missing.map((c) => c.name)).toEqual([]);
  });
});

describe('previewSource', () => {
  const source = previewSource(
    'x',
    `---\nimport A from '@/a';\n---\n<A href="/contact" src="/photo.jpg" items={[{ href: '/about', src: '/a.png' }]} />`,
  );

  it('keeps imports', () => expect(source).toContain("import A from '@/a'"));
  it('sends links nowhere', () => {
    expect(source).toContain(`href='#'`);
    expect(source).toContain(`href: '#'`);
  });
  it('draws a neutral picture for images', () => {
    expect(source).toContain('src="data:image/svg+xml');
    expect(source).toContain('src: "data:image/svg+xml');
  });
  it('names no page of another site', () => expect(source).not.toMatch(/["']\/(contact|photo|about|a\.png)/));
});
