const { logger } = require('../utils/logger');

class LoginActions {

    constructor(loginPage) {
        this.loginPage = loginPage;
    }

    async performLogin(username, password) {

        // Step 1: Click Login link
        logger.info('Clicking Login link');
        await this.loginPage.openLoginForm();

        // Step 2: Enter username
        logger.info('Entering Username');
        await this.loginPage.enterUsername(username);

        // Step 3: Enter password
        logger.info('Entering Password');
        await this.loginPage.enterPassword(password);

        // Step 4: Click Login button
        logger.info('Clicking Login button');
        await this.loginPage.clickLogin();
    }

}

module.exports = { LoginActions };