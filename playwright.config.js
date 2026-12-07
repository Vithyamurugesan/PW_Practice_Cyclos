require('dotenv').config({
    path: './config/.env.uat'
});

const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({

    testDir: './tests',

    timeout: 30000,

    expect: {
        timeout: 10000
    },

    fullyParallel: false,

    workers: 1,

    reporter: [
        ['list'],
        ['html'],
        ['allure-playwright']
    ],

    use: {
        baseURL: process.env.BASE_URL,

        browserName: 'chromium',

        headless: false,

        screenshot: 'only-on-failure',

       // video: 'retain-on-failure',

      //trace: 'retain-on-failure'
    }

});