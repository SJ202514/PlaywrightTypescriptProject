import { test, expect } from '@playwright/test'


test('Locators in Playwright', async ({ page }) => {
    // Go to URL
    await page.goto('https://github.com/BakkappaN/');
   
   
    // GetByRole
   // await page.getByRole('link', { name: 'Sign in' }).click()

    //getByLabel

    //await page.getByLabel('Homepage' , {exact :true}).first().click();

    //await page.getByAltText("View BakkappaN's full-sized avatar").click();

   // await page.waitForTimeout(5000);

   //await page.getByTestId('repositories').first().click();
   //await page.waitForTimeout(5000);
   // GetByPlaceholder, Xpath, CSSSelectors
    await page.goto('https://www.youtube.com/@testerstalk');

   // await page.getByPlaceholder('Search',{exact: true}).fill('testers talk');
    
   // await page.getByPlaceholder('Search').fill('cypress by testers talk');
   // await page.locator('//input[name="search_query"]').first().fill('playwright typescript by testers talk');
   
    //await page.waitForTimeout(3000);
     // GetByTitle
    await page.goto('https://www.google.com/');
    await page.getByRole('combobox').fill('playwright javascript by testers talk');

 
});