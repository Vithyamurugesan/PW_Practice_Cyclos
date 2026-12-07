
const { test: base, expect } = require('@playwright/test');

const { BasePage } = require('../pages/BasePage');
const { LoginPage } = require('../pages/LoginPage');
const { BankingPage } = require('../pages/BankingPage');
const { LoginActions } = require('../Actions/LoginActions');

const test = base.extend({

    basePage: async ({ page }, use) => {
        await use(new BasePage(page));
    },

    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },

    bankingPage: async ({ page }, use) => {
        await use(new BankingPage(page));
    },

    loginActions: async ({ loginPage }, use) => {
        await use(new LoginActions(loginPage));
    }

});

module.exports = { test, expect };
