import { test, expect } from '@playwright/test'

const userNames = ['standard_user1', 'standard_user2', 'standard_user3']

for (const userName of userNames) {

    test(`Test 1 -Parameterized playwright Typescript Test-invalid cred ${userName}`, async ({ page }) => {

        console.log("Test 1 execution started ....");

        await page.goto('https://www.saucedemo.com/');
        await page.locator('[data-test="username"]').fill(userName);
        await page.locator('[data-test="password"]').fill('secret_sauce1');
        await page.locator('[data-test="login-button"]').click();
        const actualError = await page.locator('[data-test="error"]').textContent();
        await expect(actualError).toEqual('Epic sadface: Username and password do not match any user in this service');

        await expect(page.getByRole('heading', { name: 'Accepted usernames are:' })).toBeVisible();
        await page.getByRole('heading', { name: 'Password for all users:' }).click();

        console.log("Test 1 execution finished ....");

    });
}

