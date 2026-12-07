import {test} from '@playwright/test'


test('COntext fixture' , async({context}) =>{

    const page = await context.newPage();

    await page.goto('http://www.google.com');
    

    


});