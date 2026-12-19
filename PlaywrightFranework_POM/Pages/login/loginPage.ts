import {LoginLocators} from './loginLocators';
import {Page} from "@playwright/test";

export class loginPage extends LoginLocators {
    constructor(page: Page) {
        super(page);
    }
    
    async Login(userID: string, password: string, captchaAnswer: string) {
        await this.userIDfield.fill(userID);
        await this.passwordField.fill(password);
        await this.captchaAnswerField.fill(captchaAnswer);
        const captchaQuestionText = await this.captchaQuestion.textContent();
        console.log("Captcha Question:", captchaQuestionText);

        //Extract captcha value and store in output, eg. 9 + 2 = ?
        const firstVal = captchaQuestionText?.split(" ")[0].trim();
        const secondVal = captchaQuestionText?.split(" ")[2].trim();
        const output = Number(firstVal) + Number(secondVal);
        await this.captchaAnswerField.fill(String(output));
        console.log("Captcha Answer:", output);

        await this.continueButton.click();
    }

    async loginWithOTP(otp: string) {
        // Enter OTP and verify
        await this.loginotpField.fill(otp)
        await this.verifyAndLoginBtton.click()

    }

    async getLoginErrorMessage() {
        return await this.loginErrorMessage.textContent()
    }



}