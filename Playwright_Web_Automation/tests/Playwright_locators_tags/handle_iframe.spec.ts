import {test, expect} from '@playwright/test'

test.describe("Iframe Handling in Playwright", () => {
    test("Handle iFrane in Playwright", async ({page}) => {
        await page.goto("https://sqatools.in/automation-practice-page/");
        await page.waitForLoadState('networkidle');

        await page.getByRole("heading", {name: "iframe"}).scrollIntoViewIfNeeded();
        const iframe = page.frameLocator('#sampleIframe');  //iframe cannot be located by playwright locators, always use CSS or Xpath
        const paragraph = iframe.locator('p[lang="zh"]');
        await expect(paragraph).toBeVisible();
        console.log(await paragraph.textContent());

    });

    test("Handle Iframe and click on link", async({page}) => {
        await page.goto("https://www.globalsqa.com/demo-site/frames-and-windows/#iFrame");
        await page.waitForLoadState('domcontentloaded');
        
        const iFrameElement = page.frameLocator('iframe[name="globalSqa"]');
        await iFrameElement.locator("#mobile_menu_toggler").click();
        await iFrameElement.getByRole("link", {name: "CheatSheets"}).click();
        const heading = iFrameElement.getByRole("heading", {name: "Cheat Sheets"});
        await expect(heading).toBeVisible();
        console.log(await heading.textContent());
    })

});