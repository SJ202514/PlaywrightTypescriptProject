import { test, expect } from '@playwright/test'

test.beforeAll(async({browser}) => {
    console.log("Running bedoreAll test");
    const context = await browser.newContext();
    const page= await context.newPage();
    await page.goto('https://www.saucedemo.com/');
});

test.beforeEach(async() => {
    console.log("Running beforeEach test");
   // await page.goto('https://www.saucedemo.com/');
});

test.afterAll(async()=>{
     console.log("Running afterAll test");
});

test.afterEach(async()=>{
     console.log("Running afterEach test");
});

test('Test 1 -My first playwright Typescript Test-invalid cred', async ({ page }) => {
    
    console.log("Test 1 execution started ....");

    //await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user1')
    await page.locator('[data-test="password"]').fill('secret_sauce1');
    await page.locator('[data-test="login-button"]').click();
    const actualError =  await page.locator('[data-test="error"]').textContent();
    await expect(actualError).toEqual('Epic sadface: Username and password do not match any user in this service');

   await expect(page.getByRole('heading', { name: 'Accepted usernames are:' })).toBeVisible();
   await page.getByRole('heading', { name: 'Password for all users:' }).click();

    console.log("Test 1 execution finished ....");

});

test('Test 2- My first playwright Typescript Test- valid cred', async ({ page }) => {

    console.log("Test 2 execution started ....");
    //await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user')
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();    
    await expect(page).toHaveTitle('Swag Labs');

     console.log("Test 2 execution finished ....");

});