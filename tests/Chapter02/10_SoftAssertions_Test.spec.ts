import { test, expect } from '@playwright/test'


test('Locators in Playwright', async ({ page }) => {
    // Go to URL
    await page.goto('https://www.youtube.com/');
    
    //visible ,editable ,enabled and empty
    await expect(page.getByPlaceholder('Search',{exact :true}).first()).toBeVisible();

    await expect(page.getByPlaceholder('Search',{exact :true}).first()).toBeEditable();

    await expect.soft((page.getByPlaceholder('Search',{exact :true}).first())).toBeEnabled();

    await expect(page.getByPlaceholder('Search',{exact :true}).first()).toBeEmpty();

    //verify url , title , text ,count ,
    await page.getByPlaceholder('Search',{exact :true}).first().click();

    await page.getByPlaceholder('Search',{exact :true}).first().fill("playwright test by testers talk" )

    await page.getByPlaceholder('Search',{exact :true}).first().press('Enter');

    await expect.soft(page).toHaveURL('https://www.youtube.com/results?search_query=playwright+test+by+testers+talk1');

    await expect(page).toHaveTitle('playwright test by testers talk - YouTube');

    //await expect(page.locator('span[id="title"]').first()).toHaveText('Latest posts from Testers Talk');

    //await expect(page.locator('span[id="title"]')).toHaveCount(4);

});