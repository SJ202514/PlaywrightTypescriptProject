import { test, expect } from '@playwright/test';


test('Test 1-Get text and get attribute in playwright', async ({ page }) => {
    // Go to URL
    await page.goto('https://github.com/BakkappaN');

    const name1 =  await page.locator('[itemprop="name"]').textContent();
    const finalName1=name1?.trim();
    
    console.log(`Name is ${finalName1}`);


    const name =  await page.locator('[itemprop="name"]').innerText();
    const finalName =name?.trim();
    
    console.log(`Name is ${finalName}`);

    expect(finalName).toBe('Testers Talk');

    const attributeValue =  await page.getByTestId('repositories').first().getAttribute('data-selected-links');
    //const finalName2 =name2?.trim();
    
    console.log(`attributeValue is ${attributeValue}`);

    expect(attributeValue).toBe('repositories /BakkappaN?tab=repositories');
    
});


