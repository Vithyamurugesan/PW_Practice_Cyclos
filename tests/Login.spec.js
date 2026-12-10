const { test, expect } = require('../fixtures/testFixtures');

const { registerHooks } = require('../hooks/Hooks');

const { getExcelData } = require('../utils/excelReader');

const { logger } = require('../utils/logger');

registerHooks(test);

// TC01 - Valid Login
test('TC01 - Verify Login with Valid Credentials', async ({
    page,
    loginActions
}) => {

    const data = await getExcelData('Sheet1', 'TestCaseID', 'TC01');

    await test.step('Perform Login', async () => {

        await loginActions.performLogin(
            data.Username,
            data.Password
        );

    });

    await test.step('Verify Successful Login', async () => {

        await expect(
            page.locator('#logout-trigger')
        ).toBeVisible();

        logger.info('TC01 - Login Successful');

    });

});



