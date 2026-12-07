import { test, expect } from '@playwright/test';


//In Playwright, you can use @ tags in test case names to categorize tests 
//and selectively execute them using --grep.
//npx playwright test --grep "@smoke" --project=chromium --headed

test.describe('@action Playwright Action Automation Code', () => {
    test('Playwright Actions as fill', async ({ page }) => {
        await page.goto('https://sqatools.in/automation-practice-page/');

        const userName = page.getByPlaceholder('Enter username');
        await userName.fill("Rahul Gupta")
        const password = page.getByPlaceholder("Enter password");
        await password.fill("User@12345")

        const userNameValue = await userName.inputValue()
        const passwordValue = await password.inputValue()
        console.log(userNameValue, passwordValue)
        //verify if user has entered correct value
        expect(userNameValue).toBe("Rahul Gupta")
        expect(passwordValue).toBe("User@12345")

        const datePicker = page.locator('#datePicker')
        await datePicker.fill('2026-11-26')

        await page.locator('#timePicker').fill('22:10')
        await page.locator('#dateTimePicker').fill('2026-11-26 22:10')
    });

    test("@rd Playwright Actions with Radio Buttons and Checkbox", async({page})=>{
        await page.goto('https://sqatools.in/automation-practice-page/');
        const rdo1 = page.locator('#male');
        expect(rdo1).not.toBeChecked(); //verify button is unchecked
        await rdo1.check(); // take action to check
        console.log("Is Checked? :", await rdo1.isChecked()) //print the result of action performed

        const chkbx = page.locator("//input[@value='Python']")       //xpath
        expect(chkbx).toBeChecked()
        await chkbx.check()
        console.log("Checkbox Status: ", await chkbx.isChecked())
        await expect(chkbx).toBeChecked()

    })

    test("Dropdown values  selection :", async({page})=> {
        await page.goto("https://sqatools.in/automation-practice-page/")
        const countryDD = page.getByLabel("Country")
        await countryDD.scrollIntoViewIfNeeded()
        // Value: select option by value. 
        await countryDD.selectOption("india")
        await page.waitForTimeout(2000)

        // Select option by label. 
        await countryDD.selectOption({label: "USA"})
        await page.waitForTimeout(2000)

        // Select by index.
        await countryDD.selectOption({index: 4})

        // select Multiple values from dropdown 
        const SkillDD = page.getByLabel("Skills")
        await SkillDD.selectOption(['Python', 'Playwright', 'Selenium'])

    })

    test("Shift click and control click :", async({page})=> {
        await page.goto("https://sqatools.in/automation-practice-page/")
        const DummyPageLink = page.getByRole("link", {name:'Dummy Page'}).first()
        await DummyPageLink.click({ modifiers: ["Control"]})
        await page.waitForTimeout(3000)

        const DummyBankingWebsite = page.getByRole("link", {name : "Dummy Banking Website"}).nth(1)
        await DummyBankingWebsite.click({ modifiers: ["Shift"] })


    });

    test("Copy content from one field to another using keyboard keys :", async({page})=> {
        await page.goto("https://sqatools.in/automation-practice-page/")
        const Username = page.getByPlaceholder("Enter username")
        await Username.fill("Johndew@gmail.com")
        // select the Content from the `UserName` field 
        await Username.press("ControlOrMeta+A")   //Control+A for windows and Linux, Meta+A  or ControlOrMeta+A for macOS
        // Copy the content. 
        await Username.press("Meta+C")

        const Address = page.getByLabel("Address")
        await Address.clear()
        // Paste content from the `UserName` field to the Address field.  
        await Address.press("Meta+V")
        // Move focus away from the input field and click on body of page
        await page.locator("body").click();

        // Hard refresh page using keyboard keys.
        await page.keyboard.press("Meta+Shift+R");
    });

    test("@upload Single file and multiple files", async({page})=> {
        await page.goto("https://sqatools.in/playwright-testing-practice/")
        const SingleFileUpload = page.locator("#singleFileInput")
        await SingleFileUpload.scrollIntoViewIfNeeded()
        await SingleFileUpload.setInputFiles("Playwright_Web_Automation/TestData/File1.txt")

        const multipleFiles = page.locator("#multipleFilesInput")
        await multipleFiles.setInputFiles(["Playwright_Web_Automation/TestData/File2.txt", "Playwright_Web_Automation/TestData/File1.txt"])
    })

     test("Drag and drop element to the target element :", async({page})=> {
        await page.goto("https://sqatools.in/automation-practice-page/")
        const DragElem = page.locator("#drag1")
        await DragElem.scrollIntoViewIfNeeded()

        const DropElem = page.locator(".drop")
        await DragElem.dragTo(DropElem)

        expect(DropElem).toContainText("Drag Me")

     });

     test("Copy and paste on mac iOS", async ({page}) => {
        await page.goto('https://sqatools.in/automation-practice-page/');
        const username1 = page.locator('#username');
        await username1.fill('shraddha@gmail.com');
        await username1.press('Meta+A'); // Select all text ; use either "Meta+A" or "ControlOrMeta+A" for macOS
        await username1.press('Meta+C'); // Copy text

        const address1 = page.locator('#address');
        await address1.fill(''); // Clear the field
        await address1.press('ControlOrMeta+V'); // Paste text 
    });

});