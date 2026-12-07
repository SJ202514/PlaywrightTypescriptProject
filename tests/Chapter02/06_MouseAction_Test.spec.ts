import { test, expect } from '@playwright/test'

test('Test 1- dropdownList Demp', async ({ page }) => {

    console.log("Test 1 execution started ....");
     await page.goto('https://jqueryui.com/droppable/');

    //await page.getByRole('link', { name: 'Draggable' }).first().click({button:'left'});

    // Middle button click
    //await page.getByRole('link', { name: 'Draggable' }).first().click({button:'middle'});

    // Right button click
    //await page.getByRole('link', { name: 'Draggable' }).first().click({button:'right'});

    await page.getByRole('link', { name: 'Contribute' }).hover();
    

});