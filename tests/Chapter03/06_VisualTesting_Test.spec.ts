import { test, expect } from '@playwright/test'

test('Visual Comparision in Playwright ', async ({ page }) => {

    await page.goto('https://github.com/login');

    await expect(page).toHaveScreenshot('GitHubLoginPage.png');

    await page.locator('#login_field').fill("Sachin1");

    await expect(page).toHaveScreenshot('GitHubLoginPage.png');

});

test('Element Visual Comparision in Playwright ', async ({ page }) => {

    await page.goto('https://github.com/login');

    await expect(page).toHaveScreenshot('GitHubLoginPage.png');

    const element = await page.locator('div.application-main > main > div > div.authentication-body.authentication-body--with-form.new-session > form');
    await expect(element).toHaveScreenshot('GitHubLoginForm.png');
    await page.locator('#login_field').fill("Sachin1");

    await expect(element).toHaveScreenshot('GitHubLoginForm.png');

});