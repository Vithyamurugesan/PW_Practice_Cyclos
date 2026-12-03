const {test: base,expect} =require('@playwright/test');

const {BasePage} = require('../pages/BasePage');
const {LoginPage} = require('../pages/LoginPage');
const {BankingPage} = require('../pages/BankingPage');

const myFixtures = {
    basePage: async ({page},use)=>{
        await use(new BasePage(page));
    },
    loginPage: async({page},use)=>{
        await use(new LoginPage(page));
    },
    bankingPage: async({page},use)=>{
        await use(new BankingPage(page));
    }
};

module.exports={test,expect};




