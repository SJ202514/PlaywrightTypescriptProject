import { test, expect } from '@playwright/test';
import { HomePage } from '../../src/pages/HomePage';
import { DashboardPage } from '../../src/pages/DashboardPage';


test('Page Object Model in Playwright', async ({ page }) => {

    //create object of homepage
    const homepage = new HomePage(page);
    await homepage.goToUrl();
    await homepage.loginUser();

    //create object of Dashboard page
    const dashboardpage = new DashboardPage(page);
    await dashboardpage.validateTitleDashboardPage(`${process.env.DASHPAGETITILE}`);
    //create object of About page

});
