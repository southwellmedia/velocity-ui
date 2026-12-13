/** Every page and every component's preview passes axe; previews fit their frame and follow the theme. */
import { expect, test, type Locator, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import data from '../../src/data/registry.json' with { type: 'json' };

import { readdirSync } from 'node:fs';

const names = (data.components as { name: string }[]).map((c) => c.name);
/** Every preview: each component's registry example, then its hand-written examples. */
const previews = [
  ...names,
  ...(data.components as { name: string; sizes?: string[] }[]).flatMap((c) => (c.sizes ?? []).map((size) => `${c.name}/size-${size}`)),
  ...readdirSync('src/examples').flatMap((component) =>
    readdirSync(`src/examples/${component}`)
      .filter((file) => file.endsWith('.astro'))
      .map((file) => `${component}/${file.replace(/^\d+-/, '').replace(/\.astro$/, '')}`),
  ),
];

/** Pro blocks are framed from their own private site, which checks them itself. */
const proPages = ['/ui/pro/hero-showcase/', '/ui/pro/thanks/'];

async function serious(page: Page, exclude?: string) {
  const builder = new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']);
  if (exclude) builder.exclude(exclude);
  const { violations } = await builder.analyze();
  return violations
    .filter((v) => v.impact === 'serious' || v.impact === 'critical')
    .map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`);
}

/** Picks an option of a ToggleGroup by pressing its label, as a person would. */
async function choose(scope: Locator, name: string) {
  await scope.locator('label').filter({ has: scope.page().getByRole('radio', { name, exact: true }) }).click();
}

for (const colorScheme of ['light', 'dark'] as const) {
  test(`site pages pass axe in ${colorScheme} mode`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce', colorScheme });
    for (const url of ['/ui/embed/showcase/', '/ui/components/', '/ui/docs/installation/', '/ui/components/button/', '/ui/components/combobox/', '/ui/components/feature-grid/']) {
      const response = await page.goto(url);
      expect(response?.status(), url).toBe(200);
      expect(await serious(page), url).toEqual([]);
    }
    for (const url of proPages) {
      const response = await page.goto(url);
      expect(response?.status(), url).toBe(200);
      expect(await serious(page, 'iframe'), url).toEqual([]);
    }
  });

  test(`every component preview passes axe in ${colorScheme} mode`, async ({ page }) => {
    test.setTimeout(300_000);
    await page.emulateMedia({ reducedMotion: 'reduce', colorScheme });
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    const found: string[] = [];
    for (const name of previews) {
      const response = await page.goto(`/ui/preview/${name}/`);
      if (response?.status() !== 200) found.push(`${name}: status ${response?.status()}`);
      for (const violation of await serious(page)) found.push(`${name}: ${violation}`);
    }
    expect(found).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test('a preview fits its frame, changes width and follows the theme', async ({ page }) => {
  await page.goto('/ui/components/feature-grid/');
  const frame = page.locator('[data-preview-frame]');
  await expect.poll(() => frame.evaluate((f) => f.getBoundingClientRect().height)).not.toBe(512);
  await choose(page.locator('[data-preview]').first(), 'Phone width');
  await expect.poll(() => frame.evaluate((f) => f.getBoundingClientRect().width)).toBe(390);
  const inner = page.frameLocator('[data-preview-frame]').locator('html');
  const dark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
  await page.locator('#theme-toggle').click();
  await expect(inner).toHaveClass(dark ? /^(?!.*\bdark\b)/ : /\bdark\b/);
});

test('an install command copies', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/ui/components/button/');
  const panel = page.locator('[data-code]').filter({ hasText: '@velocity-astro/ui add button' });
  await panel.locator('[data-copy]').click();
  await expect(panel.locator('[data-copy]')).toHaveAttribute('aria-label', 'Copied');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('npx @velocity-astro/ui add button');
});

test('the side column leads to every component', async ({ page }) => {
  await page.goto('/ui/components/');
  for (const name of names) await expect(page.locator(`aside a[href="/ui/components/${name}/"]`)).toHaveCount(1);
});

test('the Code tab shows the example source', async ({ page }) => {
  await page.goto('/ui/components/button/');
  const preview = page.locator('[data-preview]').first();
  await choose(preview, 'Code');
  await expect(preview.getByRole('radio', { name: 'Code', exact: true })).toBeChecked();
  const code = preview.locator('[data-code-size]:not([hidden]) [data-code]');
  await expect(code).toBeVisible();
  await expect(code).toContainText('Button');
});

test('the size switch shows the component at each size, code too', async ({ page }) => {
  await page.goto('/ui/components/button/');
  const preview = page.locator('[data-preview]').first();
  await expect(preview.getByRole('radio', { name: 'MD', exact: true })).toBeChecked();
  await choose(preview, 'LG');
  await expect(preview.locator('[data-preview-frame]')).toHaveAttribute('src', '/ui/preview/button/size-lg/');
  await choose(preview, 'Code');
  await expect(preview.locator('[data-code-size="lg"]')).toContainText('size="lg"');
});

test('the side column shows the page you are on', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 800 });
  await page.goto('/ui/components/hero/');
  const active = page.locator('[data-docs-nav] [aria-current="page"]');
  await expect(active).toBeInViewport();
});

test('Pro pages frame the private Pro site and point at its registry', async ({ page }) => {
  await page.goto('/ui/pro/hero-showcase/');
  await expect(page.locator('[data-preview-frame]')).toHaveAttribute('src', /^https:\/\/pro\.ui\.deployvelocity\.com\/preview\/hero-showcase\/$/);
  await expect(page.getByText('add pro/hero-showcase')).toBeVisible();
});
