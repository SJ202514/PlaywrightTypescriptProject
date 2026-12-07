import { test, expect } from '@playwright/test'

test('Timeouts is playwright Test-invalid cred', async ({ page }) => {

    test.setTimeout(1 * 60 * 1000); 
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user')
    await page.locator('[data-test="password"]').fill('secret_sauce1');
    await page.locator('[data-test="login-button1"]').click({timeout:5000});
    const actualError =  await page.locator('[data-test="error"]').textContent();
    await expect(actualError).toEqual('Epic sadface: Username and password do not match any user in this service');
    await expect(page).toHaveTitle('Swag Labs',{timeout :5000});
    
    await expect(page.getByRole('heading', { name: 'Accepted usernames are:' })).toBeVisible();
    await page.getByRole('heading', { name: 'Password for all users:' }).click();
    //await page.getByRole('heading', { name: 'Password for all users:1' }).click();

   //await page.waitForTimeout(60000);

});