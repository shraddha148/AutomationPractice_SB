/* There are 4 types of hooks in PW - beforeAll, afterAll, beforeEach, afterEach
/execution order of hooks and tests in a describe block`
before All //runs once before all tests in the test suite
        - before each
             - test 1
        - after each
        - before each
             - test 2
        - after each
        - before each
             - test 3
        - after each
after All

*/

import {BrowserContext, expect, Page, test} from '@playwright/test'
let page: Page
let context : BrowserContext

test.describe("@ecom Banking website", async()=> {
    test.beforeAll("Login to Website", async({browser})=> {
        context = await browser.newContext()
        page = await context.newPage()
        await page.goto("https://sqatools.in/dummy-ecommerce-website/")
        await page.getByRole("button", { name: "Login" }).click()
        await page.getByRole("link", {name: "Log in"}).click()
        await page.getByTestId("login-username").fill("testuser")
        await page.getByTestId("login-password").fill("Test@123")
        await page.getByRole("button", { name: "Log in" }).click()
    });

    test.afterAll("Logout from Website", async()=> {
        await page.getByTestId("account-button").click()
        await page.getByRole("button", {name: "Log out"}).click()
        await context.close()
    });

    test.beforeEach("All products", async()=> {
        const AllProducts = page.getByRole("heading", {name: "All products"}).first()
        await expect(AllProducts).toBeVisible()
    })

    test.afterEach("Navigate to All products", async()=> {
        const AllProductsLink = page.getByRole("link", {name: "All products"}).first()
        await AllProductsLink.click()
    })

    test("Test1", async()=> {
        await page.getByRole("link", {name: "Clothing"}).click()
    })

    test("Test2", async()=> {
        await page.getByRole("link", {name: "Electronics"}).click()
    })

    test("Test3", async()=> {
        await page.getByRole("link", {name: "Digital products"}).click()
    })


});