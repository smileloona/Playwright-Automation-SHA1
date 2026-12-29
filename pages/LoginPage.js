import { expect } from '@playwright/test';

export class LoginPage {
    constructor(page) {
        this.page = page;

        // Locators
        this.usernameInput = page.locator('#username');
        this.passwordInput = page.locator('#password');
        this.signInButton = page.getByRole('button', { name: 'Sign in' });
        this.accountOverview = page.locator('#account');

        //Error messages
        this.incorrectPasswordError = page.locator('#error1');
        this.incorrectUsernameError = page.locator('#error2');
        this.emptyFieldsError = page.locator('#error3');
        this.invalidLoginError = page.locator('#error4');
    }

    // Login action
    async login(username, password) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.signInButton.click();
    }

    // Verify invalid login error
    async verifyInvalidLoginError() {
        await expect(this.invalidLoginError).toBeVisible();
    }

    // Verify empty fields error
    async verifyEmptyFieldsError() {
        await expect(this.emptyFieldsError).toBeVisible();
    }

    // Verify incorrect password error
    async verifyIncorrectPasswordError() {
        await expect(this.incorrectPasswordError).toBeVisible();
    }

    // Verify incorrect username error
    async verifyIncorrectUsernameError() {
        await expect(this.incorrectUsernameError).toBeVisible();
    }

    // Verify accountOverview is visible
    async verifyAccountOverviewVisible() {
        await expect(this.accountOverview).toBeVisible();
    }

    //verify accountOverview not visible
    async verifyAccountOverviewNotVisible() {
        await expect(this.accountOverview).not.toBeVisible();
    }


}
