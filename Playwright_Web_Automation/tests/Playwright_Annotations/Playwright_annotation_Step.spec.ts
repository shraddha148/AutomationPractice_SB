import {expect, test} from '@playwright/test'

test.describe("@actionstep Playwright Action Automation Code", async()=> {
    test("Playwright Actions as fill", async({page})=> {
        let UserName:any = null
        let Password:any = null
        await test.step("Launch website URL", async()=> {
            await page.goto("https://sqatools.in/automation-practice-page/")
        })

        await test.step("Enter Username and Password", async()=> {
            UserName = page.getByPlaceholder("Enter username")
            await UserName.fill("Rahul Gupta")
            Password  = page.getByPlaceholder("Enter password")
            await Password.fill("User@12345")
        })

        

        await test.step("Get values from Username and Password field", async()=> {
             // Get the entered value from the `UserName` field. 
            const UserNameValue = await UserName.inputValue()
            const PasswordValue = await Password.inputValue()
            console.log(UserNameValue, PasswordValue)

            // If the user has entered the correct value 
            expect(UserNameValue).toBe("Rahul Gupta")
            expect(PasswordValue).toBe("User@12345")    
        })
       
        await test.step("Enter Date and time", async()=> {
            const datePicker = page.locator("#datePicker")
            // Playwright, we have to follow the following pattern to provide the date. 
            // yyyy-mm-dd
            await datePicker.fill("2026-11-29")
            console.log(await datePicker.inputValue())
            await page.locator("#timePicker").fill("22:10")
            await page.locator("#dateTimePicker").fill("2026-11-29 22:10")
        });
    })

});