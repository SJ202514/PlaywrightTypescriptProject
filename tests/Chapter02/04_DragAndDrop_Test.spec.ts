import { test, expect } from '@playwright/test'

test('Test 1- dropdownList Demp', async ({ page }) => {

    console.log("Test 1 execution started ....");
     await page.goto('https://jqueryui.com/droppable/');

     const iframe = page.frameLocator('[class="demo-frame"]');

     const dragElement = iframe.locator('[id="draggable"]');

      const dropElement = iframe.locator('[id="droppable"]');

      await dragElement.dragTo(dropElement);

});