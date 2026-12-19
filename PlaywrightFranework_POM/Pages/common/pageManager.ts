import {loginPage} from '../login/loginPage';
import {Page} from '@playwright/test';

export class PageManager {
    readonly page: Page;
    readonly loginpage: loginPage;

    constructor(page: Page) {
        this.page = page;
        this.loginpage = new loginPage(this.page);
    }
}


