import { test, expect } from '@playwright/test'

test('Test 1- dropdownList Demp', async ({ page }) => {

    console.log("Test 1 execution started ....");
    await page.goto('https://www.facebook.com/reg/?entry_point=login');
    //await page.getByRole('button' , {name :'Create new account'}).click();


    
    //select dropdown using value
    await page.getByLabel('Select month').click();
   await  page.waitForTimeout(3000);
     await page.getByRole('listbox').isEnabled();
     await page.getByRole('listbox').selectOption('3');

    //select dropdown using visible text

    // await page.getByLabel('Select month').selectOption('Oct');

    //validate all the options

   // await expect(page.locator('#month > option')).toHaveText(['Jan', 'Feb', 'Mar','Apr', 'May', 'Jun', 'Jul','Aug', 'Sep', 'Oct', 'Nov', 'Dec']);

});