import { PageManager } from '../Pages/common/pageManager'
import {test as base} from '@playwright/test'
import * as TD from '../TestData/testData'

type TestFixtures = {
    PManage: PageManager        //custom fixture 1
}

type WorkerFixtures = {
    PMlogin: PageManager        //custom fixture 2
}

export const test = base.extend<TestFixtures, WorkerFixtures>({
    // Fixture 1 with test scope 
    PManage: async({page}, use)=> {
        //setup
        const PM = new PageManager(page)
        //provide fixture to the test
        await use(PM)
        // teardown
        await page.waitForTimeout(3_000)
        await page.close()
    }, 

    // Fixture 2 with workers scope 
    PMlogin: [async({browser}, use)=> {
        const context = await browser.newContext()
        const page = await context.newPage()
        const PM = new PageManager(page)
        await PM.loginpage.navigate(TD.BankWebsite.url)
        await PM.loginpage.Login(
            TD.BankWebsite.customeID,
            TD.BankWebsite.password,
            TD.BankWebsite.otp
        )
        await PM.loginpage.loginWithOTP(TD.BankWebsite.otp)
        await use(PM)
        // Teardown
        await context.close()
    }, {scope: 'worker'}]
})