import {expect, test} from '@playwright/test'

test.describe("@healthlogin Different login with different environment", ()=> {
    test("Environment Specific login", async({page})=> {
        await page.goto(process.env.BASE_URL!)
        await page.getByTestId("username").fill(process.env.USERNAMEID!)
        await page.getByTestId("password").fill(process.env.PASSWORD!)
        await page.getByTestId("login-submit").click()
        expect(page.getByRole("heading", {name: `${process.env.NAME_HEADING!}`})).toBeVisible()
    })
})