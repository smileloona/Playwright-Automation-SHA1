const { test, expect } = require('@playwright/test');

// test('Download Bill', async ({ page }) => {
//     await page.goto('https://www.rogers.com');
//     await page.getByRole('button', { name: 'Sign in' }).click();
//     await page.getByRole('link', { name: 'MyRogers', exact: true }).click();
//     await page.locator("css=#ds-form-input-id-0").fill('smileloona@gmail.com');
//     await page.getByRole('button', { name: 'Continue' }).click();
//     await page.getByRole('textbox', { name: 'Password' }).fill('Rogers@0123');
//     await page.getByRole('button', { name: 'Sign in' }).click();
// })

test('Download Bill', async ({ page }) => {
    console.log('Step 1: Opening Rogers');
    await page.goto('https://www.rogers.com');

    console.log('Step 2: Clicking Sign in');
    await page.getByRole('button', { name: 'Sign in' }).click();

    console.log('Step 3: Selecting MyRogers');
    await page.getByRole('link', { name: 'MyRogers', exact: true }).click();

    console.log('Step 4: Entering email');
    await page.locator('#ds-form-input-id-0').fill('*******@gmail.com');

    console.log('Step 5: Clicking Continue');
    await page.getByRole('button', { name: 'Continue' }).click();

    await page.waitForTimeout(3000);

    await page.screenshot({
        path: 'after-continue.png',
        fullPage: true
    });

    console.log(await page.locator('body').innerText());

    console.log('Step 6: Entering password');
    await page.getByRole('textbox', { name: 'Password' }).fill('*******');

    console.log('Step 7: Clicking Sign in');
    await page.getByRole('button', { name: 'Sign in' }).click();
});

// Testing Git branch workflow