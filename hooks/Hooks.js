
const { logger } = require('../utils/logger');

function registerHooks(test) {

    // Runs before all test cases
    test.beforeAll(async () => {

        logger.info('Starting Cyclos Automation Execution');

    });

    // Runs before every test case
    test.beforeEach(async ({ basePage }, testInfo) => {

        logger.info(`Starting Test: ${testInfo.title}`);

        await basePage.navigateToHomePage();

    });

    // Runs after every test case

    test.afterEach(async ({ page }, testInfo) => {

        if (testInfo.status !== testInfo.expectedStatus) {

            logger.error(`Test FAILED: ${testInfo.title}`);

            // Take screenshot only if page is still open
            if (!page.isClosed()) {

                const screenshotPath = testInfo.outputPath('failure.png');

                await page.screenshot({
                    path: screenshotPath,
                    fullPage: true
                });

                logger.error(`Screenshot saved: ${screenshotPath}`);
            }

        } else {

            logger.info(`Test PASSED: ${testInfo.title}`);

        }

    });

    // Runs after all test cases
    test.afterAll(async () => {

        logger.info('Completed Cyclos Automation Execution');

    });

}

module.exports = { registerHooks };
