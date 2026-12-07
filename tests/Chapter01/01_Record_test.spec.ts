import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {

  await test.step('Navigating to URL', async () => {
    await page.goto('https://github.com/');
    await page.getByRole('link', { name: 'Sign in' }).click();
  });

  await test.step('Enter username password to URL', async () => {
    await page.getByRole('textbox', { name: 'Username or email address' }).fill('testerstalk');
    await page.getByRole('main').click();
    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill('test123');
  });

  await test.step('Click on Sign In', async () => {
    await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  });

  await test.step('NValidating the error', async () => {
    await expect(page.getByRole('alert')).toContainText('Incorrect username or password.');
  });
});

