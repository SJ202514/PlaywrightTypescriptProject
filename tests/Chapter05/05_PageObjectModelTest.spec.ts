import { test} from '../../src/fixture/TestFixture';
import { HomePage } from '../../src/pages/HomePage';
import { DashboardPage } from '../../src/pages/DashboardPage';


test('Page Object Model in Playwright', async ({ page }) => {
    console.log("Test Execution started..");
    //create object of homepage
    const homepage = new HomePage(page);
    await homepage.goToUrl();
    await homepage.loginUser();

    //create object of Dashboard page
    const dashboardpage = new DashboardPage(page);
    await dashboardpage.validateTitleDashboardPage(`${process.env.DASHPAGETITILE}`);
    //create object of About page
    console.log("Test Execution ended..");
});
