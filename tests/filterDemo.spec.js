const { test, expect } = require('@playwright/test')

test('Filter', async ({ page }) => {
    test.setTimeout(60000);
    await page.goto('https://www.amazon.ca/');
    await page.getByRole('button', { name: 'Open All Categories Menu' }).click();
    await page.getByRole('button', { name: 'Echo & Alexa' }).click();
    await page.getByText('See all devices with Alexa').first().click();
    await page.locator("xpath=//*[@id='anonCarousel1']")
        .filter({ hasText: 'Amazon Echo Studio with Home Camera' })
        .getByRole('button')
        .click();
})