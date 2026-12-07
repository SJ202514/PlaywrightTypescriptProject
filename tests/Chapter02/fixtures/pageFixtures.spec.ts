import { test, expect } from '@playwright/test'

test('My first playwright Typescript Test- valid cred', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user')
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();    
    await expect(page).toHaveTitle('Swag Labs');

});