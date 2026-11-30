import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const page_url = new URL('../index.html', import.meta.url).href;

test('has no accessibility violations (WCAG 2.2 AA)', async ({ page }) => {
  await page.goto(page_url);
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length})`)).toEqual([]);
});

test('every image loads and the page does not scroll sideways', async ({ page }) => {
  await page.goto(page_url);
  for (const img of await page.locator('img').all()) {
    await img.scrollIntoViewIfNeeded();
    const loaded = await img.evaluate((el) => el.complete && el.naturalWidth > 0);
    expect(loaded, await img.getAttribute('src')).toBe(true);
  }
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test('the Content-Security-Policy blocks nothing the page needs', async ({ page }) => {
  const blocked = [];
  page.on('console', (msg) => {
    if (/Content Security Policy/i.test(msg.text())) blocked.push(msg.text());
  });
  await page.goto(page_url);
  await page.waitForLoadState('load');
  expect(blocked).toEqual([]);
});
