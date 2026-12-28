/// <reference types="node" />

import {test} from '../../fixtures/baseFixture'

test.describe("@loginenv Login Feature Test cases", async()=> {
    //test.setTimeout(120_000)
    test("Login with valid credentials ", async({PManage})=> {
        await PManage.loginpage.navigate(process.env.BASE_URL!)

        console.log("URL:", PManage.page.url())
        console.log("Page Title:", await PManage.page.title())

        console.log(
            "Customer ID locator count:",
            await PManage.page.getByTestId('login-cid').count()
        )
        await PManage.loginpage.login(
            process.env.USERNAMEID!,
            process.env.PASSWORD!,
            process.env.OTP!,
        )
        await PManage.loginpage.loginWithOTP(process.env.OTP!)
    })

})