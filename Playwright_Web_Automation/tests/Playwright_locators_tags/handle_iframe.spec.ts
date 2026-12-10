import {test, expect} from '@playwright/test'

/*frameLocator() only accepts a CSS or XPath selector to identify the iframe. 
Once inside the iframe, you can use Playwright's regular locator methods to interact with its elements.
*/

test.describe("Iframe Handling in Playwright", () => {
    test("Handle iFrane in Playwright", async ({page}) => {
        await page.goto("https://sqatools.in/automation-practice-page/");
        await page.waitForLoadState('networkidle');

        await page.getByRole("heading", {name: "iframe"}).scrollIntoViewIfNeeded();
        const iframe = page.frameLocator('#sampleIframe');  //$$ iframe cannot be located by playwright locators, always use CSS or Xpath
        const paragraph = iframe.locator('p[lang="zh"]');
        await expect(paragraph).toBeVisible();
        console.log(await paragraph.allTextContents());

    });

    test("Handle Iframe and click on link", async({page}) => {
        await page.goto("https://www.globalsqa.com/demo-site/frames-and-windows/#iFrame");
        await page.waitForLoadState('domcontentloaded');
        
        const iFrameElement = page.frameLocator('iframe[name="globalSqa"]');
        await iFrameElement.locator("#mobile_menu_toggler").click();
        await iFrameElement.getByRole("link", {name: "CheatSheets"}).click();
        const textContents = await iFrameElement.getByRole("heading", {name: "List Of CheatSheets"}).allTextContents();
        console.log(textContents);
    });

});