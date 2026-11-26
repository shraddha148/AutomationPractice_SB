import {test, expect} from '@playwright/test';

test.describe("Automation using Playwright", () => {
    test("Booking Website", async({page})=>{
        await page.goto('https://sqatools.in/dummy-booking-website/');
        await page.getByRole('textbox', {name: 'Username'}).fill('testuser');
        await page.getByRole('textbox',{name: 'Password'}).fill('Test@123');
        await page.getByRole('checkbox',{name: 'Remember me'}).check();
        await page.getByTestId('login-button').click();
        await expect(page.locator('.entry-title')).toHaveText('Dummy Booking Website');
        await page.getByRole('radio', {name: 'One way'}).check();
        await page.getByTestId('from-city').selectOption('Mumbai (BOM)');
        await page.getByTestId('to-city').selectOption('Delhi (DEL)');
        await page.getByTestId('depart-date').fill('2026-12-12');
        await page.getByTestId('cabin-class').selectOption('Business');
        await page.getByLabel('Non-stop flights only').check();
        await page.getByRole('button', {name: 'Search flights'}).click();
        const flight = page.locator('.fb-flight').filter({hasText: '18:00'}).first();
        await expect(flight).toBeVisible();
        await flight.getByTestId('select-flight').click();
        await page.close()
    });
});