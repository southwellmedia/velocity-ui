/**
 * Analytics and cookie consent on the docs pages, from the main site's settings (/api/analytics.json,
 * a rewrite in production, answered here from a fixture shaped like the live answer). Google is never
 * reached: its addresses are answered empty and counted.
 */
import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import analytics from './fixtures/analytics.json' with { type: 'json' };

async function serve(page: Page, body: unknown) {
  const tags: string[] = [];
  await page.route('**/api/analytics.json', (route) => route.fulfill({ json: body }));
  await page.route(/googletagmanager\.com|google-analytics\.com/, (route) => {
    tags.push(route.request().url());
    return route.fulfill({ status: 200, contentType: 'text/javascript', body: '' });
  });
  return tags;
}

const layer = (page: Page) => page.evaluate(() => ((window as unknown as { dataLayer?: IArguments[] }).dataLayer ?? []).map((a) => Array.from(a)));

test.describe('outside Europe (opt out)', () => {
  test.use({ timezoneId: 'America/Chicago' });

  test('the tag starts with consent defaults first, no banner, and the floating button opts out', async ({ page }) => {
    const tags = await serve(page, analytics);
    await page.goto('/ui/components/button/');
    await expect(page.locator('#consent-reopener')).toBeVisible();
    await expect(page.locator('#consent-banner')).toBeHidden();
    expect(tags).toEqual(['https://www.googletagmanager.com/gtag/js?id=G-XSXKTE2W15']);
    const calls = await layer(page);
    expect(calls.findIndex((c) => c[0] === 'consent')).toBeLessThan(calls.findIndex((c) => c[0] === 'config'));

    await page.locator('#consent-reopener').click();
    const settings = page.getByRole('dialog', { name: 'Privacy Settings' });
    await expect(settings).toBeVisible();
    await expect(settings.getByRole('switch', { name: 'Analytics' })).toBeChecked();
    await expect(settings.getByRole('switch', { name: 'Necessary' })).toBeDisabled();
    await settings.locator('label[for="consent-analytics"]').click();
    await settings.getByRole('button', { name: 'Save Preferences' }).click();
    await expect(settings).toBeHidden();
    const saved = JSON.parse((await page.evaluate(() => localStorage.getItem('velocity-consent'))) ?? '{}');
    expect(saved.categories.analytics).toBe(false);
    expect((await layer(page)).at(-1)).toEqual(['consent', 'update', expect.objectContaining({ analytics_storage: 'denied' })]);
  });
});

test.describe('in Europe', () => {
  test.use({ timezoneId: 'Europe/Berlin' });

  for (const colorScheme of ['light', 'dark'] as const) {
    test(`the banner asks first and passes axe in ${colorScheme} mode`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce', colorScheme });
      await serve(page, analytics);
      await page.goto('/ui/components/');
      const banner = page.locator('#consent-banner');
      await expect(banner).toBeVisible();
      await expect(banner.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute('href', 'https://deployvelocity.com/privacy/');
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
      expect(violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => v.id)).toEqual([]);
      await banner.getByRole('button', { name: 'Decline All' }).click();
      await expect(banner).toBeHidden();
      await page.reload();
      await expect(page.locator('#consent-reopener')).toBeVisible();
      await expect(banner).toBeHidden();
    });
  }
});

test('nothing loads when analytics is off, and previews never count', async ({ page }) => {
  const tags = await serve(page, { analytics: null });
  await page.goto('/ui/components/button/');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#consent-reopener')).toBeHidden();
  await page.goto('/ui/preview/button/');
  await page.waitForLoadState('networkidle');
  expect(await page.locator('#consent-reopener').count()).toBe(0);
  expect(tags).toEqual([]);
});
