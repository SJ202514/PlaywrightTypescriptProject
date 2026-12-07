import {test as base} from '@playwright/test'
import { HomePage } from '../pages/HomePage';
import { DashboardPage } from '../pages/DashboardPage';
import {TestData} from '../interface/Module1TestData.interface'

export const test = base.extend<{
    saveLogs: void;
    homepage:HomePage;
    dashboardpage:DashboardPage;
    testdata:TestData
}>({
    saveLogs: [async ({ }, use) => {
        console.log('Global before is running...');

        await use();

        console.log('Global afterEach is running...');
    },
    {auto:true}],
    homepage : async({page} ,use) =>{
        const homepage =new HomePage(page);
        await use(homepage);
    },

    dashboardpage:async({page} , use) =>{
      const dashboardpage =new DashboardPage(page);
      await use(dashboardpage);  
    },

    testdata:async({page} ,use) =>{
    const dashboardpage =new loadTestData(page);
      await use(data);
    },
});

export { expect } from '@playwright/test';