import {test , expect} from '@playwright/test'

test('Capturing screen shot in playwright' , async({page})=>{
//Go to Url

await page.goto('https://www.youtube.com/@testerstalk');

//Element screen shot 

await page.locator('#page-header-container').screenshot({path : './screenshots/ElementScreenshot.png'});

//page screen shots

await page.screenshot({path :'./screenshots/PageScreenshots.png'});

//full page screen shots

await page.screenshot({path: './screenshots/FullPagescreenshot.png', fullPage:true});

});