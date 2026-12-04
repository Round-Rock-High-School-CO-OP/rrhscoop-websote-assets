const { test, expect } = require('@playwright/test');
const { createServer } = require('../../tools/easter-hunt-preview.cjs');

let server, base;
test.beforeAll(async () => {
  server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});
test.afterAll(async () => {
  if (server) await new Promise(resolve => server.close(resolve));
});

test('the Mrs Worswick tag suppresses the automatic preview on every page and reload', async ({ page }) => {
  await page.goto(base + '/iframes/projects/index.html?=mrs-worswick');
  await page.waitForFunction(() => window.RRHS_HUNT_INTRO);
  await page.waitForTimeout(1500);
  await expect(page.locator('.hunt-tour, .hunt-intro-dialog')).toHaveCount(0);
  await page.locator('.hunt-counter-trigger').click();
  await expect(page.locator('.hunt-tour')).toBeVisible();

  await page.goto(base + '/iframes/faq/index.html?=mrs-worswick');
  await page.waitForFunction(() => window.RRHS_HUNT_INTRO);
  await page.reload();
  await page.waitForFunction(() => window.RRHS_HUNT_INTRO);
  await page.waitForTimeout(1500);
  await expect(page.locator('.hunt-tour, .hunt-intro-dialog')).toHaveCount(0);
  await page.locator('.hunt-counter-trigger').click();
  await expect(page.locator('.hunt-tour')).toBeVisible();
});
