import {test} from '../../fixtures/baseFixture'

test.describe("@loginenv Login Feature Test cases", async()=> {
    //test.setTimeout(120_000)
    test("Login with valid credentials ", async({PManage})=> {
        await PManage.loginpage.navigate(process.env.BASE_URL!)
        await PManage.loginpage.login(
            process.env.USERNAMEID!,
            process.env.PASSWORD!,
        )
        await PManage.loginpage.loginWithOTP(process.env.OTP!)
    })

})