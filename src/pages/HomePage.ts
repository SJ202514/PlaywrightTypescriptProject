import { Page, Locator } from "@playwright/test";


export class HomePage {

    readonly page: Page;
    readonly userinputbox: Locator;
    readonly passinputbox: Locator;
    readonly submitbutton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.userinputbox = page.locator('[data-test="username"]');
        this.passinputbox = page.locator('[data-test="password"]');
        this.submitbutton = page.locator('[data-test="login-button"]');

    }

    async goToUrl() {
        await this.page.goto(`${process.env.SAUCE_DEMO}`);
    }

    async enterUser() {
        await this.userinputbox.fill(`${process.env.USERNAME1}`);
    }

    async enterPassword() {
        await this.passinputbox.fill(`${process.env.PASSWORD1}`);
    }

    async submit() {
        await this.submitbutton.click();
    }
    async loginUser(){
        await this.enterUser();
        await this.enterPassword();
        await this.submit();
    }
}