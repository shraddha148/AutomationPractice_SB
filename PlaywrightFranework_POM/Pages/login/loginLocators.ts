import {BasePage} from "../common/BasePage";
import {Page} from "@playwright/test";

export class LoginLocators extends BasePage {
    constructor(page: Page) {
        super(page);
    }
    
    // Locators for login page elements
    get userIDfield() {
        return this.page.getByTestId("login-cid")
    }

    get passwordField() {
        return this.page.getByTestId("login-password")
    }

    get captchaQuestion() {
        return this.page.getByTestId("captcha-question")
    }

    get captchaAnswerField() {
        return this.page.getByTestId("login-captcha")
    }

    get continueButton() {
        return this.page.getByTestId("login-button")
    }

    get loginotpField() {
        return this.page.getByTestId("login-otp")
    }

    get verifyAndLoginBtton() {
        return this.page.getByTestId("otp-submit")
    }


    get loginErrorMessage() {
        return this.page.getByTestId("login-message")
    }
}
