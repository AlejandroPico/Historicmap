import { test, expect } from '@playwright/test';

test('the globe keeps a starry space in every era and the Pleistocene ice and exposed shelves use the glacial surface', async ({ page }) => {
  test.setTimeout(240000);
  const errors: string[] = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto('/#year=2026&view=globe');
  await expect(page.locator('#map')).toHaveAttribute('data-loaded-year', '2026', { timeout: 90000 });
  await expect(page.locator('#map')).toHaveClass(/globe-space/);
  await expect(page.locator('#map')).not.toHaveClass(/deep-space/);
  await expect(page.locator('#map')).toHaveAttribute('data-glacial-surface', '');
  await page.goto('/#year=-20000&view=mercator');
  await expect(page.locator('#map')).toHaveAttribute('data-loaded-year', '-20000', { timeout: 90000 });
  await expect(page.locator('#map')).not.toHaveClass(/globe-space/);
  await expect(page.locator('#map')).toHaveAttribute('data-ice-visible', 'true');
  await expect(page.locator('#map')).toHaveAttribute('data-glacial-surface', 'ice+shelves', { timeout: 30000 });
  expect(Number(await page.locator('#map').getAttribute('data-sea-level'))).toBeLessThan(-100);
  await page.locator('#layers-button').click();
  await page.locator('#shelf-layer').click();
  await expect(page.locator('#map')).toHaveAttribute('data-glacial-surface', 'ice');
  await expect(page.locator('#shelf-layer')).toHaveAttribute('aria-pressed', 'false');
  expect(errors).toEqual([]);
});
