import { Page, Locator, expect } from "@playwright/test";


export class DashboardPage {

    readonly page: Page;
    readonly hamMenu : Locator;
    readonly aboutlink: Locator;
    
    constructor(page: Page) {
        this.page = page;
        this.hamMenu = page.locator('[id="react-burger-menu-btn"]');
        this.aboutlink = page.getByRole('link',{name: "About"});
    }

    async validateTitleDashboardPage(title:string) {
        await expect(this.page).toHaveTitle(title);
    }

    async clickHambergurManu() {
        await this.hamMenu.click();
    }

    async clickaboutlink() {
        await this.aboutlink.click();
    }

}