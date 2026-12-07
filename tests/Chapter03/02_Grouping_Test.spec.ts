import { test, expect } from '@playwright/test';

test.describe('Smoke Test', () => {
    test('Test 1', async ({ page }) => {
        // Go to URL
        await page.goto('https://www.google.com/');
        // Search with keywords
        await page.getByLabel('Search', { exact: true }).fill('playwright by testers talk');

    });
});

test.describe('Regression Test', () => {
    test('Test 2', async ({ page }) => {
        // Go to URL
        await page.goto('https://www.google.com/');
        // Search with keywords
        await page.getByLabel('Search', { exact: true }).fill('playwright by testers talk');

    });

    test('Test 3', async ({ page }) => {
        // Go to URL
        await page.goto('https://www.google.com/');
        // Search with keywords
        await page.getByLabel('Search', { exact: true }).fill('playwright by testers talk');

    });
});




