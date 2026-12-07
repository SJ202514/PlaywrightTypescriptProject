import { test, expect } from '@playwright/test'

test.skip('My first playwright Typescript Test-invalid cred', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user1')
    await page.locator('[data-test="password"]').fill('secret_sauce1');
    await page.locator('[data-test="login-button"]').click();
    const actualError =  await page.locator('[data-test="error"]').textContent();
    await expect(actualError).toEqual('Epic sadface: Username and password do not match any user in this service');

   await expect(page.getByRole('heading', { name: 'Accepted usernames are:' })).toBeVisible();
   await page.getByRole('heading', { name: 'Password for all users:' }).click();

});

test('My first playwright Typescript Test- valid cred', async ({ page }) => {
    console.log("Test execution started in watch mode");
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user')
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();    
    await expect(page).toHaveTitle('Swag Labs');

});