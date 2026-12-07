import { test, expect } from '@playwright/test';


test('Iterating elements in playwright', async ({ page }) => {
    // Go to URL
    await page.goto('https://github.com/BakkappaN');
    const repositories = await page.$$('.repo');

    for (const repositorie of repositories) {
       const reponame = await repositorie.textContent();
       console.log(`1st loop ${reponame}`);

    }
   
    for(let index=0; index < repositories.length;index++){
        const reponame = await repositories[index].textContent();
        console.log(`2nd loop ${reponame}`);

    }
    
    const repolinks = await page.locator('.repo');
    const count = await repolinks.count();
    for(let index =0; index < count ;index++){
        const reponame= await repolinks.nth(index).textContent();
        console.log(`3rd loop ${reponame}`);
    }
    
});


