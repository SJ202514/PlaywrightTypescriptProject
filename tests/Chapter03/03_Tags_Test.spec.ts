import { test, expect } from '@playwright/test';


test('Test 1',({tag:'@SmokeTest'}), async ({ page }) => {
    // Go to URL
    await page.goto('https://www.google.com/');
    // Search with keywords
    await page.getByLabel('Search', { exact: true }).fill('playwright by testers talk');
    await page.getByLabel('Search', { exact: true }).press('Enter');    
});


test('Test 2',({tag:['@SmokeTest','@RegressionTest']}), async ({ page }) => {
    // Go to URL
    await page.goto('https://www.google.com/');
    // Search with keywords
    await page.getByLabel('Search', { exact: true }).fill('playwright by testers talk');
    await page.getByLabel('Search', { exact: true }).press('Enter');
    
});


test('Test 3',({tag:['@SmokeTest']}), async ({ page }) => {
    // Go to URL
    await page.goto('https://www.google.com/');
    // Search with keywords
    await page.getByLabel('Search', { exact: true }).fill('playwright by testers talk');
    await page.getByLabel('Search', { exact: true }).press('Enter');
    
});