import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  timeout: 60000
  await page.goto('https://www.rogers.com/');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.locator('[data-test-id="my-rogers"]').getByRole('link', { name: 'Sign in' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('smileloona@gmail.com');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Rogers@0123');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('button', { name: 'Billing & Payment' }).click();
  await page.getByRole('link', { name: 'View Your Bill View Your Bill' }).click();
  await page.getByRole('button', { name: 'Save PDF' }).click();
  await page.getByRole('button', { name: 'Download bills' }).click();
  await page.getByRole('button', { name: 'Close', description: 'Close' }).click();
});