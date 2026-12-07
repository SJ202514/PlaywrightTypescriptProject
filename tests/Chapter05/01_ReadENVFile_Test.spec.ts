// Import playwright module
import { test, expect } from '@playwright/test';

/**
 * Author Testers Talk
 */
test('Read ENV file config in playwright', async ({ page }) => {

    await page.setViewportSize({
        width:1190,height:200
        
    });
    await page.goto(`${process.env.GOOGLE_URL}`);

    // Search with keywords
    await page.getByLabel('Search', { exact: true }).fill(`${process.env.GOOGLE_INPUT}`); //checked just for testing and this is not right practice to use env here.
    await page.getByLabel('Search', { exact: true }).press('Enter');
    await expect(true).toBe(true);
 }); 