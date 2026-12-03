import {test} from '@playwright/test'

test.describe("Locator chaining and filter", async()=> {
    test("indentify the add to button with filter", async({page})=> {
        await page.goto("https://www.saucedemo.com/inventory.html")

        await page.getByLabel("Username").fill("standard_user")
        await page.getByLabel("Password").fill("secret_sauce")
        await page.locator("#login-button").click()

        const invetryItem  = page.locator(".inventory_item").filter({hasText: "Sauce Labs Backpack"})
        // identify the child element add to cart with locator chaining 
        await invetryItem.getByRole("button", {name: "Add to cart"}).click()

    });
    test("Select element with location filters", async({page})=> {
        await page.goto('https://sqatools.in/dummy-ecommerce-website/');
        await page.waitForLoadState("domcontentloaded");
        const topItemFilter1 = page.locator("article.sp-prod").filter({has: page.getByRole("link", {name: "Kids Smartwatch"})}).filter({hasText: "23,299"})
        //const topItem1 = topItemFilter1.filter({hasText: "23,299"})
        await topItemFilter1.scrollIntoViewIfNeeded()
        await topItemFilter1.getByRole("button", {name: "Add to cart"}).click()
    });
});