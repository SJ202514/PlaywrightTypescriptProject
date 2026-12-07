import { Page, Locator, expect } from "@playwright/test";


export class AboutPage {

    readonly page: Page;

    constructor(page: Page) {
        this.page = page;

    }
    async validateTitleAboutPage(title: string) {
        await expect(this.page).toHaveTitle(title);
    }
}