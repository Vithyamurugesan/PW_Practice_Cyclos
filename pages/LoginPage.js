
const { BasePage } = require('./BasePage');

class LoginPage extends BasePage {

    constructor(page) {
        super(page);

        // Correct Locators
        this.loginLink = page.locator('#login-link');

        this.usernameInput = page.getByPlaceholder('User');

        this.passwordInput = page.getByPlaceholder('Password');

        this.submitButton = page.getByRole('button', {
            name: /login|submit|sign in/i
        });
    }

    // Open Login Form
    async openLoginForm() {

        await this.loginLink.click();

        // Wait until username field is visible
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

}

module.exports = { LoginPage };
