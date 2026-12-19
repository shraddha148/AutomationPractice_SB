import {test as base, Page} from '@playwright/test';

type MyFixtures = {
    credentials: any;
    myPage: Page;
};

export const test = base.extend<MyFixtures>({
    credentials: async ({}, use: any) => {
        const userCred = {
            username: 'testuser',
            password: 'Test@123'
        };
        await use(userCred);    //$$  heart of the fixture, before use is setup and after use is teardown
        console.log("Test completed");
    },

    myPage: [async ({ browser }, use) => {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto("https://sqatools.in/dummy-ecommerce-website/");
        await page.getByRole("button", { name: "Login" }).click();
        await page.getByRole("link", { name: "Log in" }).click();
        await page.getByTestId("login-username").fill("testuser");
        await page.getByTestId("login-password").fill("Test@123");
        await page.getByRole("button", { name: "Log in" }).click();
        await use(page);
        await context.close();
    }, { scope: 'worker' }]
});