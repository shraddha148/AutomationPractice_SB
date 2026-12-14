/* 6 types of timeouts are available in playwright-
- Test timeout : Default timeout for each of the test cases is 30 seconds. 
             - set test timeout using test.setTimeout(40_000) method
                -> The 40 seconds will be applicable to one single test case. 

             - set test timeout on suite level using test.describe() method
                         test.describe("suite"=> {
                              test.setTimeout(45_000)
                         })
                -> The 45 seconds will be applicable to all the test cases present in the suite.

             - config level using playwright.config.ts file
                -> The 50 seconds will be applicable to all the test cases present in the project.
                       { timeout: 60_000 }

- Expect timeout : Default expect timeout is 5 seconds. Whenever we want to verify certain 
                   values or verification we want to perform, then expect timeout will come into the picture. 
                   - set expect timeout action specific : 
                        await expect(page.getByRole("textbox", {name: "Username"})).toHaveValue("testuser", {timeout: 10_000})
                   - set expect timeout globally.
                        expect : {
                                     timeout : 10_000
                                  }

- Action Timeout : We can set action-specific timeout to two levels:
                        - Action level: await page.getByRole("textbox", {name: "Password"}).fill("Test@123", {timeout: 10_000})
                        - Config level:  use : { 
                                                    actionTimeout : 15_000 
                                            }
               
- Navigation timeout : We load any website. At that time, we can specify a time. That is called a navigation timeout.
                       - step specfic navigation timeout : await page.goto("https://sqatools.in/dummy-booking-website/", {timeout : 10_000})
                       - config navigation timeout : 
                          use : { 
                                    navigationTimeout : 15_000 
                                }

- Fixture timeout : We can set fixture-specific timeout to two levels:
                        - Fixture level: test.beforeEach(async({page})=> {
                                                test.setTimeout(40_000) // 40 seconds timeout for this test case
                                                await page.goto("https://sqatools.in/dummy-booking-website/", {timeout : 10_000})
                                            })
                        - Config level:  use : { 
                                                    fixtureTimeout : 15_000 
                                                }
                       
- Global timeout: Timeouts that are required to execute all the test cases in a test suite, set on config level only.
                 - globalTimeout : 2*60*60*1000, // 2-hour global timeout 

*/

/* Config file : playwright.config.ts

import { defineConfig } from '@playwright/test';

export default defineConfig({

    // Maximum time for each test
    timeout: 60000,

    // Maximum time for assertions
    expect: {
        timeout: 10000
    },

    // Maximum time for the entire test execution
    globalTimeout: 3600000,

    use: {

        // Maximum time for each action
        actionTimeout: 10000,

        // Maximum time for navigation
        navigationTimeout: 30000,

    }

});



*/
import {test, expect} from '@playwright/test'

test.describe("Playwright Timeout", ()=> {
    test.setTimeout(35_000) // 35 sec timeout for all the the test cases

    test("Booking website login 1", async({page})=> {
        test.setTimeout(40_000) // 40 seconds timeout for this test case
        await page.goto("https://sqatools.in/dummy-booking-website/", {timeout : 10_000})
        await page.getByRole("textbox", {name: "Username"}).fill("testuser")
        await expect(page.getByRole("textbox", {name: "Username"})).toHaveValue("testuser", {timeout: 10_000})

        await page.getByRole("textbox", {name: "Password"}).fill("Test@123", {timeout: 10_000})
        await expect(page.getByRole("textbox", {name: "Password"})).toHaveValue("Test@123")

        await page.getByRole("button", {name: "Log in"}).click()
    })

    test("Booking website login with label", async({page})=> {
        await page.goto("https://sqatools.in/dummy-booking-website/")
        await page.getByLabel("Username").fill("testuser")
        await page.getByLabel("Password").fill("Test@123")
        await page.locator("#login-btn").click()
        await page.close()
    })
    

});