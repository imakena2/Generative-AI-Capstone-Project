const { test, expect } = require('@playwright/test');

test('Ariedez homepage loads', async ({ page }) => {
  await page.goto('https://www.ariedezsystems.com/');
  await expect(page).toHaveTitle(/Ariedez|Systems|Technology/i);
});

test('Ariedez contact page loads', async ({ page }) => {
  await page.goto('https://www.ariedezsystems.com/contact');
  await expect(page.locator('body')).toContainText(/Contact|Phone|Email/i);
});

test('Ariedez about page loads', async ({ page }) => {
  await page.goto('https://www.ariedezsystems.com/about');
  await expect(page.locator('body')).toContainText(/About|Ariedez|mission|vision/i);
});