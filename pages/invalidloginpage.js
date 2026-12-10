
const { BasePage } = require('./BasePage');
const { expect } = require('@playwright/test');

class invalidloginpage extends BasePage {

    constructor(page) {
        super(page);

        // Locators
        this.loginLink = page.locator('#login-link');

        this.usernameInput = page.getByPlaceholder('User');

        this.passwordInput = page.getByPlaceholder('Password');

        this.submitButton = page.getByRole('button', {
            name: /login|submit|sign in/i
        });

        // Error Notification
        this.errorNotification = page.locator(
            "//div[normalize-space(.)='The given name / password are incorrect. Please, try again.']"
        );
    }

    // Open Login Form
    async openLoginForm() {
        await this.loginLink.click();

        await this.usernameInput.waitFor({
            state: 'visible',
            timeout: 10000
        });
    }

    // Enter Username
    async enterUsername(username) {
        await this.usernameInput.fill(String(username));
    }

    // Enter Password
    async enterPassword(password) {
        await this.passwordInput.fill(String(password));
    }

    // Click Login
    async clickLogin() {
        await this.submitButton.click();
    }

    // Verify Invalid Login Error
    async verifyInvalidLoginError() {
        await expect(this.errorNotification).toBeVisible();

        await expect(this.errorNotification).toHaveText(
            'The given name / password are incorrect. Please, try again.'
        );
    }
}

module.exports = { invalidloginpage };
