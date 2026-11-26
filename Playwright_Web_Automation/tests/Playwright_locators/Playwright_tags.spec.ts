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

        const chkbx = page.locator("//input[@value='Python']")
        expect(chkbx).toBeChecked()
        await chkbx.check()
        console.log("Checkbox Status: ", await chkbx.isChecked())
        await expect(chkbx).toBeChecked()

    })
});


//command to run @tag test case - test("@smoke Smoke Test")
