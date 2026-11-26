import {test, expect} from '@playwright/test';

test("Login with credentials", async ({page}) => {
    await page.goto('https://sqatools.in/dummy-booking-website/');
    await page.locator('#login-username').fill('testuser');
    await page.locator('#login-password').fill('Test@123');
    await page.locator('#login-btn').click();
});