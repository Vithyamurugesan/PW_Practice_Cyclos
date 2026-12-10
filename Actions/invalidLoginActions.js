const { logger } = require('../utils/logger');

class InvalidLoginActions {

    constructor(loginPage) {
        this.loginPage = loginPage;
    }

    async performInvalidLogin(username, password) {

        logger.info('Opening Login Form');
        await this.loginPage.openLoginForm();

        logger.info('Entering Invalid Username');
        await this.loginPage.enterUsername(username);

        logger.info('Entering Invalid Password');
        await this.loginPage.enterPassword(password);

        logger.info('Clicking Login Button');
        await this.loginPage.clickLogin();

        logger.info('Verifying Invalid Login Error');
        await this.loginPage.verifyInvalidLoginError();
    }
}

module.exports = { InvalidLoginActions };