const { test, expect } = require('@playwright/test')

test('List Items', async ({ page }) => {
    test.setTimeout(60000);
    await page.goto('https://github.com/');
    await expect(page.getByRole('listitem')).toHaveCount(76);
})