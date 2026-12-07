import {test ,expect} from '@playwright/test'

test('Keyboard actions' , async({page}) => {

await page .goto("https://www.google.com");

await page.getByRole('combobox', { name: 'Search' }).click();
await page.getByRole('combobox', { name: 'Search' }).fill("What is Playwright");
//await page.getByRole('combobox', { name: 'Search' }).first().press('Enter');
await page.waitForTimeout(3000);

//await page.getByLabel('Search', {exact : true}).first().click();

await page.keyboard.press('Control+A');
await page.keyboard.press('Delete');

//await page.getByLabel('Search', {exact : true}).first().click();
await page.keyboard.press('Tab');
await page.keyboard.press('Enter');
});