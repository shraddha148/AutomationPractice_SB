import {test} from '../../fixtures/baseFixture'
import * as TD from '../../TestData/testData'

test.describe("Login Feature Test cases", ()=> {
    //test.setTimeout(120_000)
    test("Login with valid credentials ", async({PManage})=> {
        await PManage.loginpage.navigate(TD.BankWebsite.url)
        await PManage.loginpage.Login(
            TD.BankWebsite.customeID,
            TD.BankWebsite.password,
            TD.BankWebsite.otp,
        )
        await PManage.loginpage.loginWithOTP(TD.BankWebsite.otp)
    })

    test("Login with invalid credentials ", async({PManage})=> {
        await PManage.loginpage.navigate(TD.BankWebsite.url)
        await PManage.loginpage.Login(
            TD.BankWebsite.invalidCred.customeID,
            TD.BankWebsite.invalidCred.password,
            TD.BankWebsite.invalidCred.otp
        )
        const errorMessage = await PManage.loginpage.getLoginErrorMessage()
        test.expect(errorMessage).toContain(TD.BankWebsite.invalidCred.errorMessage)
    })
})