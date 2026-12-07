import { test, expect } from '@playwright/test'

test('My first playwright Typescript Test- valid cred', async ({ browser }) => {

    const context = await browser.newContext();
    const page= await context.newPage();
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user')
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();    
    await expect(page).toHaveTitle('Swag Labs');

    const context1 = await browser.newContext();
    const page1= await context1.newPage();
    await page1.goto('https://www.saucedemo.com/');
    await page1.locator('[data-test="username"]').fill('standard_user')
    await page1.locator('[data-test="password"]').fill('secret_sauce');
    await page1.locator('[data-test="login-button"]').click();    
    await expect(page1).toHaveTitle('Swag Labs');


});