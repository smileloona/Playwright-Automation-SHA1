const { test, expect } = require('@playwright/test')

test('Launch application', async ({ page }) => {
    await page.goto('https://playwright.dev/docs/intro');
    await page.getByAltText('Playwright logo').first().click();
})