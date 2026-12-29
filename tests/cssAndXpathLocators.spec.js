const { test, expect } = require('@playwright/test')

test('Launch application', async ({ page }) => {
    await page.goto('https://www.facebook.com/');
    await page.locator('xpath=//*[@id="_R_1h6kqtmappb6amH1_"]').fill('Smile Loona');
    await page.locator('css=#_R_1hmkqtmappb6amH1_').fill('Loona Smile');
})

