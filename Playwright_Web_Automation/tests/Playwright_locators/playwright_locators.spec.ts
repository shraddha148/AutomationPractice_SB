import {test, expect} from '@playwright/test'
// https://sqatools.in/playwright-testing-practice/
// Practice all your Playwright locators method on this page? 

test.describe("Playwright locators :", async()=> {
    test("getByRole() Method", async({page})=> {
        await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html")
        const btn = page.getByRole("button", {name:"Primary Action"})
        console.log(await btn.isVisible())
        await expect(btn).toBeVisible()
        await btn.click()

        await page.getByRole("textbox", {name: "Username:"}).fill("mohit Sharma")
        await page.getByRole("checkbox", {name: "Accept terms"}).check()

        const text1 = await page.locator("[role='navigation'] ul li a").first().textContent()
        console.log("Text1 :", text1)
        const text2 = await page.locator("[role='navigation'] ul li a").nth(1).textContent()
        console.log("Text2 :", text2)

        const allText = await page.locator("[role='navigation'] ul li a").allTextContents()
        console.log(allText)
    })

    test("getByText() Locators Method", async({page})=> {
        await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html")
        const elem1 = page.getByText("List item 1")
        console.log(await elem1.textContent())

        const btn = page.getByText("Submit Form")
        await expect(btn).toBeEnabled()

    });

    test("getByLabel() Locator Method", async({page})=> {
        // <label id="age-label">Your Age:</label>
        // The `getByLabel` method can only be used if we have the label as a tag name or attribute. 
        await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html")
        await page.getByLabel("Email Address:").fill("sqatools@gmail.com")
        await page.getByLabel("Password:").fill("user@12345")
        await page.getByLabel("Your Age:").fill("25")
        await page.getByLabel("Standard").check()
        await page.locator("//input[@value='express']").check()
    });

    test("getByPlaceholder() Locator Method", async({page}) => {
        await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html")
        await page.getByPlaceholder("Enter your full name").fill("Shraddha Bansode");
        await page.getByPlaceholder("Type your message here...").fill("Added testing text");
     test("getByAltText() locator method :", async({page})=> {
        // <img alt="logo image" src="https://playwright.dev/img/playwright-logo.svg">
        await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html")
        const images = page.getByAltText("logo image")
        expect(images).toBeVisible()

    });

    test("getByAltText() locator method :", async({page})=> {
        // <img alt="logo image" src="https://playwright.dev/img/playwright-logo.svg">
        await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html")
        const images = page.getByAltText("logo image")
        expect(images).toBeVisible()

    })

    test("getByTitle() locator method :", async({page})=> {
        // <a href="#" title="Home page link">Home</a>
        await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html")
        const text1 = await page.getByTitle("Home page link").textContent()
        console.log(text1)

        const text2 = await page.getByTitle("Tooltip text").textContent()
        console.log(text2)
    })

    test("getByTestId() locator method :", async({page})=> {
        // <li data-testid="nav-products"><a href="#">Products</a></li>
        await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html")
        const Products = await page.getByTestId("product-grid").allTextContents()
        console.log(Products)
    });
});