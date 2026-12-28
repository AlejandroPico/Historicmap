import { test, expect } from '@playwright/test';

test('human evolution portal tree, unified index and browser history navigation', async ({ page }) => {
  test.setTimeout(180000);
  const errors: string[] = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto('/#year=-45000');
  await expect(page.locator('#map')).toHaveAttribute('data-loaded-year', '-45000', { timeout: 90000 });
  await page.locator('#encyclopedia-button').click();
  await expect(page.locator('#encyclopedia')).toHaveAttribute('data-article', 'fecha--45000');

  // El desplegable de la escala geológica abre su artículo introductorio.
  await page.locator('#encyclopedia-index summary[data-encyclopedia-intro="escala-temporal"]').click();
  await expect(page.locator('#encyclopedia')).toHaveAttribute('data-article', 'escala-temporal');
  await expect(page.locator('#encyclopedia-index [data-encyclopedia-entry="escala-temporal"]')).toBeVisible();

  // «Evolución humana» abre su portada, que contiene el árbol completo; las especies van en su subdesplegable.
  await page.locator('#encyclopedia-index summary[data-encyclopedia-intro="humanidad-evolucion-humana"]').click();
  await expect(page.locator('#encyclopedia')).toHaveAttribute('data-article', 'humanidad-evolucion-humana');
  const tree = page.locator('#encyclopedia-article .enc-htree');
  await expect(tree).toBeVisible();
  const rows = await tree.locator('.htree-row').count();
  expect(rows).toBe(39);
  await expect(tree.locator('.htree-flow-g')).toHaveCount(4);
  await expect(page.locator('#encyclopedia-index [data-encyclopedia-entry="hominin-afarensis"]')).toHaveCount(1);
  await tree.locator('[data-htree="all"]').click();
  await expect(tree).toHaveAttribute('data-all', 'false');
  expect(await tree.locator('.htree-row').count()).toBeLessThan(rows);
  await tree.locator('[data-htree="lin"]').click();
  await expect(tree).toHaveAttribute('data-log', 'false');
  await expect(tree.locator('.htree-flow-g')).toHaveCount(0);

  // Las fichas de especie conservan el comparador y enlazan al árbol general.
  await tree.locator('.htree-row[data-encyclopedia-entry="hominin-neanderthal"]').click();
  await expect(page.locator('#encyclopedia')).toHaveAttribute('data-article', 'hominin-neanderthal');
  await expect(page.locator('#encyclopedia-article #human-compare-b')).toBeAttached();
  await expect(page.locator('#encyclopedia-article .enc-htree')).toHaveCount(0);
  await expect(page.locator('#encyclopedia-article .human-tree-link [data-encyclopedia-entry="humanidad-evolucion-humana"]')).toBeVisible();

  // Atrás y adelante del navegador recorren la enciclopedia y, al salir de ella, la cierran.
  await page.goBack();
  await expect(page.locator('#encyclopedia')).toHaveAttribute('data-article', 'humanidad-evolucion-humana');
  await page.goForward();
  await expect(page.locator('#encyclopedia')).toHaveAttribute('data-article', 'hominin-neanderthal');
  await page.locator('#encyclopedia-back').click();
  await expect(page.locator('#encyclopedia')).toHaveAttribute('data-article', 'humanidad-evolucion-humana');
  await page.goBack(); await page.goBack();
  await expect(page.locator('#encyclopedia')).toHaveAttribute('data-article', 'fecha--45000');
  await page.goBack();
  await expect(page.locator('#encyclopedia')).not.toBeVisible();
  await expect(page.locator('#map')).toHaveAttribute('data-loaded-year', '-45000');
  expect(errors).toEqual([]);
});

test('encyclopedia map links open the site on the map at its date', async ({ page }) => {
  test.setTimeout(180000);
  const errors: string[] = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto('/#year=-45000');
  await expect(page.locator('#map')).toHaveAttribute('data-loaded-year', '-45000', { timeout: 90000 });
  await page.locator('#encyclopedia-button').click();
  await page.locator('#encyclopedia-index summary[data-encyclopedia-intro="humanidad-evolucion-humana"]').click();
  await expect(page.locator('#encyclopedia')).toHaveAttribute('data-article', 'humanidad-evolucion-humana');
  await page.locator('#encyclopedia-article .enc-maplink[data-encyclopedia-site="ARCH-SDB-DEEP-9F9A5BBEB4B6"]').click();
  await expect(page.locator('#encyclopedia')).not.toBeVisible();
  await expect(page.locator('#map')).toHaveAttribute('data-loaded-year', '-1800000', { timeout: 90000 });
  await expect(page.locator('#map')).toHaveAttribute('data-focused-site', 'ARCH-SDB-DEEP-9F9A5BBEB4B6', { timeout: 60000 });
  await expect(page.locator('#selection')).toBeVisible();
  await expect(page.locator('#selection-title')).toContainText('Dmanisi');
  expect(errors).toEqual([]);
});

test('prehistory portal opens from its dropdown and culture links focus the cultural region on the map', async ({ page }) => {
  test.setTimeout(180000);
  const errors: string[] = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto('/#year=-45000');
  await expect(page.locator('#map')).toHaveAttribute('data-loaded-year', '-45000', { timeout: 90000 });
  await page.locator('#encyclopedia-button').click();
  await page.locator('#encyclopedia-index summary[data-encyclopedia-intro="prehistoria"]').click();
  await expect(page.locator('#encyclopedia')).toHaveAttribute('data-article', 'prehistoria');
  await expect(page.locator('#encyclopedia-index [data-encyclopedia-entry="prehistoria-altamira"]')).toHaveCount(1);
  await page.locator('#encyclopedia-article .enc-maplink[data-encyclopedia-site="CULTURE-CARDIAL-WARE-CULTURE-3F34C75B"]').first().click();
  await expect(page.locator('#encyclopedia')).not.toBeVisible();
  await expect(page.locator('#map')).toHaveAttribute('data-loaded-year', '-4900', { timeout: 90000 });
  await expect(page.locator('#map')).toHaveAttribute('data-focused-site', 'CULTURE-CARDIAL-WARE-CULTURE-3F34C75B', { timeout: 60000 });
  await expect(page.locator('#selection')).toBeVisible();
  expect(errors).toEqual([]);
});

test('history portal opens from its dropdown and political links focus the map entity', async ({ page }) => {
  test.setTimeout(180000);
  const errors: string[] = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto('/#year=-2250');
  await expect(page.locator('#map')).toHaveAttribute('data-loaded-year', '-2250', { timeout: 90000 });
  await page.locator('#encyclopedia-button').click();
  await page.locator('#encyclopedia-index summary[data-encyclopedia-intro="historia"]').click();
  await expect(page.locator('#encyclopedia')).toHaveAttribute('data-article', 'historia');
  await expect(page.locator('#encyclopedia-index [data-encyclopedia-entry="historia-acad"]')).toHaveCount(1);
  await page.locator('#encyclopedia-article [data-encyclopedia-entry="historia-acad"]').first().click();
  await expect(page.locator('#encyclopedia')).toHaveAttribute('data-article', 'historia-acad');
  await page.locator('#encyclopedia-article .enc-maplink[data-encyclopedia-site="AKKADIAN-EMPIRE"]').first().click();
  await expect(page.locator('#encyclopedia')).not.toBeVisible();
  await expect(page.locator('#map')).toHaveAttribute('data-focused-site', 'AKKADIAN-EMPIRE', { timeout: 60000 });
  await expect(page.locator('#selection')).toBeVisible();
  expect(errors).toEqual([]);
});

test('a key with cultural and political windows focuses the political entity in its later years', async ({ page }) => {
  test.setTimeout(180000);
  const errors: string[] = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto('/#year=-1550');
  await expect(page.locator('#map')).toHaveAttribute('data-loaded-year', '-1550', { timeout: 90000 });
  await page.locator('#encyclopedia-button').click();
  await page.locator('#encyclopedia-index summary[data-encyclopedia-intro="historia"]').click();
  await page.locator('#encyclopedia-index details.enc-subgroup > summary', { hasText: 'Egeo' }).first().click();
  await page.locator('#encyclopedia-index [data-encyclopedia-entry="historia-creta-minoica"]').first().click();
  await expect(page.locator('#encyclopedia')).toHaveAttribute('data-article', 'historia-creta-minoica');
  await page.locator('#encyclopedia-article .enc-maplink[data-encyclopedia-site="REFERENCE-MINOAN-PALATIAL-NETWORKS"]').last().click();
  await expect(page.locator('#encyclopedia')).not.toBeVisible();
  await expect(page.locator('#map')).toHaveAttribute('data-focused-site', 'REFERENCE-MINOAN-PALATIAL-NETWORKS', { timeout: 60000 });
  await expect(page.locator('#selection')).toBeVisible();
  expect(errors).toEqual([]);
});

test('the date page shows the century and epoch panoramas of the consulted year', async ({ page }) => {
  test.setTimeout(180000);
  const errors: string[] = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto('/#year=-1274');
  await expect(page.locator('#map')).toHaveAttribute('data-loaded-year', '-1274', { timeout: 90000 });
  await page.locator('#encyclopedia-button').click();
  await expect(page.locator('#encyclopedia')).toHaveAttribute('data-article', 'fecha--1274');
  const century = page.locator('#encyclopedia-article #enc-ctx-historia-panorama-siglo-13-ac');
  const epoch = page.locator('#encyclopedia-article #enc-ctx-historia-panorama-bronce-final');
  await expect(century).toHaveCount(1);
  await expect(epoch).toHaveCount(1);
  expect(await century.evaluate((c, e) => !!(c.compareDocumentPosition(e!) & Node.DOCUMENT_POSITION_FOLLOWING), await epoch.elementHandle())).toBe(true);
  await expect(page.locator('#encyclopedia-index [data-encyclopedia-entry="historia-panorama-siglo-13-ac"]')).toHaveCount(1);
  expect(errors).toEqual([]);
});

test('Iron Age panoramas and territorial references reach the map', async ({ page }) => {
  test.setTimeout(180000);
  const errors: string[] = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto('/#year=-753');
  await expect(page.locator('#map')).toHaveAttribute('data-loaded-year', '-753', { timeout: 90000 });
  await page.locator('#encyclopedia-button').click();
  await expect(page.locator('#encyclopedia-article #enc-ctx-historia-panorama-siglo-8-ac')).toHaveCount(1);
  await expect(page.locator('#encyclopedia-article #enc-ctx-historia-panorama-hierro-imperios')).toHaveCount(1);
  await page.locator('#encyclopedia-index summary[data-encyclopedia-intro="historia"]').click();
  await page.locator('#encyclopedia-article [data-encyclopedia-entry="historia-olmecas-la-venta"]').first().click();
  await expect(page.locator('#encyclopedia')).toHaveAttribute('data-article', 'historia-olmecas-la-venta');
  await page.locator('#encyclopedia-article .enc-maplink[data-encyclopedia-site="HIST-Q135364"]').nth(1).click();
  await expect(page.locator('#map')).toHaveAttribute('data-loaded-year', '-800', { timeout: 90000 });
  await expect(page.locator('#map')).toHaveAttribute('data-focused-site', 'HIST-Q135364', { timeout: 60000 });
  expect(errors).toEqual([]);
});

test('political map links after 300 BC resolve the catalogue key', async ({ page }) => {
  test.setTimeout(180000);
  const errors: string[] = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto('/#year=-245');
  await expect(page.locator('#map')).toHaveAttribute('data-loaded-year', '-245', { timeout: 90000 });
  await page.locator('#encyclopedia-button').click();
  await page.locator('#encyclopedia-index summary[data-encyclopedia-intro="historia"]').click();
  await page.locator('#encyclopedia-article [data-encyclopedia-entry="historia-mundo-helenistico"]').first().click();
  await expect(page.locator('#encyclopedia')).toHaveAttribute('data-article', 'historia-mundo-helenistico');
  // Las fuentes que solo llevan DOI también se muestran, con su enlace.
  await expect(page.locator('#encyclopedia-article .encyclopedia-references a[href^="https://doi.org/10."]').first()).toBeVisible();
  await page.locator('#encyclopedia-article .enc-maplink[data-encyclopedia-site="SELEUCID-EMPIRE"]').first().click();
  await expect(page.locator('#map')).toHaveAttribute('data-focused-site', 'SELEUCID-EMPIRE', { timeout: 90000 });
  expect(errors).toEqual([]);
});

test('years after Christ show their century and epoch panoramas', async ({ page }) => {
  test.setTimeout(180000);
  await page.goto('/#year=541');
  await expect(page.locator('#map')).toHaveAttribute('data-loaded-year', '541', { timeout: 90000 });
  await page.locator('#encyclopedia-button').click();
  await expect(page.locator('#encyclopedia-article #enc-ctx-historia-panorama-siglo-6-dc')).toHaveCount(1);
  await expect(page.locator('#encyclopedia-article #enc-ctx-historia-panorama-antiguedad-tardia')).toHaveCount(1);
});

test('the classical and Hellenistic years show their panoramas', async ({ page }) => {
  test.setTimeout(180000);
  await page.goto('/#year=-44');
  await expect(page.locator('#map')).toHaveAttribute('data-loaded-year', '-44', { timeout: 90000 });
  await page.locator('#encyclopedia-button').click();
  await expect(page.locator('#encyclopedia-article #enc-ctx-historia-panorama-siglo-1-ac')).toHaveCount(1);
  await expect(page.locator('#encyclopedia-article #enc-ctx-historia-panorama-mundo-helenistico-romano')).toHaveCount(1);
});

test('the years of the caliphates and the Tang show their panoramas', async ({ page }) => {
  test.setTimeout(180000);
  await page.goto('/#year=800');
  await expect(page.locator('#map')).toHaveAttribute('data-loaded-year', '800', { timeout: 90000 });
  await page.locator('#encyclopedia-button').click();
  await expect(page.locator('#encyclopedia-article #enc-ctx-historia-panorama-siglo-8-dc')).toHaveCount(1);
  await expect(page.locator('#encyclopedia-article #enc-ctx-historia-panorama-601-1000')).toHaveCount(1);
});
