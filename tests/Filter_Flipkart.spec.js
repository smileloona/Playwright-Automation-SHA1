const { test, expect } = require('@playwright/test')

test('Filter', async ({ page }) => {
    test.setTimeout(1000000);
    await page.goto('https://www.flipkart.com/');
    await page.locator('xpath=//body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[8]').click();


})    