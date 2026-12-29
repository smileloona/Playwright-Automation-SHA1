const { test, expect } = require('@playwright/test')

test('Launch application', async ({ page }) => {
    await page.goto('https://www.facebook.com/');
    await page.getByRole("link", { name: "Forgot password?" }).click();
})

// test('Launch application', async ({ page }) => {
//     await page.goto('https://www.facebook.com/');
//     await page.getByText('Forgot password?').click();
// })


// test('Launch application', async ({ page }) => {
//     await page.goto('https://www.facebook.com/');
//     await page.getByTitle('Facebook').click();
// })

// test('Launch application', async ({ page }) => {
//     await page.goto('https://www.facebook.com/');
//     await page.getByLabel('Email or mobile number').fill('test@example.com');
// })
