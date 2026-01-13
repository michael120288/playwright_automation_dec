import { Page, Locator } from "@playwright/test";

export class NewTabPage {
    private readonly page: Page;
    public readonly newTabLink: Locator

    constructor(page: Page) {
        this.page = page;
        this.newTabLink = page.locator('a[href="/windows/new"]')
    }

    // Navigate to New Tab Page
    public async navigateToNewTabPage(): Promise<void> {
        const url = "https://practice.expandtesting.com/windows"
        await this.page.goto(url);
    }

    public async newTabOpen(): Promise<Page> {
        const [newPage] = await Promise.all([
            this.page.context().waitForEvent('page'),//wait for new tab to open 
            this.newTabLink.click()
        ])

        await newPage.waitForLoadState();
        return newPage
    }
}