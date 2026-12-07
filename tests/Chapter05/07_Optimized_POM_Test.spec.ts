import { test} from '../../src/fixture/TestFixture';

test('Page Object Model in Playwright', async ({ page ,homepage  ,dashboardpage }) => {

    //create object of homepage
    //const homepage = new HomePage(page);
    await homepage.goToUrl();
    await homepage.loginUser();

    //create object of Dashboard page
    // dashboardpage = new DashboardPage(page);
    await dashboardpage.validateTitleDashboardPage(`${process.env.DASHPAGETITILE}`);
    //create object of About page

});
