import {test} from '../../Fixtures/baseFixture';
import {BrowserContext, expect, Page} from '@playwright/test';
let page: Page;

test.describe("@ecom Banking Website", async()=> {
    test.setTimeout(240000);
    test.beforeAll("Login to Website", async({myPage})=> {
        page = myPage;
    });
    test.afterAll("Logout from Website", async()=> {    
        await page.getByTestId("account-button").click();
        await page.getByRole("button", {name: "Log out"}).click();
        await page.close();
    });

    test.beforeEach("All products", async()=> { 
        const AllProducts = page.getByRole("heading", {name: "All products"}).first();
        await expect(AllProducts).toBeVisible();
    });
    
    test.afterEach("Navigate to All products", async()=> {
        const AllProductsLink = page.getByRole("link", {name: "All products"}).first();
        await AllProductsLink.click();
    });

    test("Test1", async()=> {
        await page.getByRole("link", {name: "Clothing"}).click();
    });
    
    test("Test2", async()=> {
        await page.getByRole("link", {name: "Electronics"}).click();
    });

    test("Test3", async()=> {
        await page.getByRole("link", {name: "Digital products"}).click();
    });
});


