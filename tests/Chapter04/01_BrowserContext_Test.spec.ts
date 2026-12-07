import { test, expect } from '@playwright/test'

test('Multiple browser.tab in playwright', async ({ page , browser }) => {
    console.log("Test execution started in watch mode");
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user')
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();    
    await expect(page).toHaveTitle('Swag Labs');

    //new broswer session
    const context1 = await browser.newContext();
    const page1 = await context1.newPage();

    await page1.goto('https://www.saucedemo.com/');
    await page1.locator('[data-test="username"]').fill('standard_user')
    await page1.locator('[data-test="password"]').fill('secret_sauce');
    await page1.locator('[data-test="login-button"]').click();    
    await expect(page1).toHaveTitle('Swag Labs');

    //create new tab
    const newtab = await context1.newPage();
    await newtab.goto('https://www.saucedemo.com/');
    await newtab.locator('[data-test="username"]').fill('standard_user')
    await newtab.locator('[data-test="password"]').fill('secret_sauce');
    await newtab.locator('[data-test="login-button"]').click();    
    await expect(newtab).toHaveTitle('Swag Labs');

});