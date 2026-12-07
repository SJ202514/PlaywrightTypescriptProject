import { test, expect } from '@playwright/test';


test('Test 1', async ({ page }) => {
    // Go to URL
    await page.goto('https://www.google.com/');
    // Search with keywords
    await page.getByLabel('Search', { exact: true }).fill('playwright by testers talk');
    await page.getByLabel('Search', { exact: true }).press('Enter');  
    await expect('Sachin2').toHaveLength(10); 
});
