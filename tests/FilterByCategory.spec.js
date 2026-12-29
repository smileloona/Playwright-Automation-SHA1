const { test, expect } = require('@playwright/test')

test('Filter By Category', async ({ page }) => {
    test.setTimeout(1000000);
    await page.goto('https://www.ae.com/ca/en');
    await page.locator("xpath=//a[@class='link_vAuZy text_PWm8y link_S8eWD'][normalize-space()='Men']").hover();
    await page.getByRole('link', { name: 'Bottoms', exact: true }).click();
    await page.getByRole('button', { name: 'size' }).click();
    await page.getByText('l tall', { exact: true }).click();
    await page.getByText('Newest').click();
})    