
const { test, expect } = require('../fixtures/testFixtures');

const { registerHooks } = require('../hooks/Hooks');

const { getExcelData } = require('../utils/excelReader');

const { logger } = require('../utils/logger');

registerHooks(test);

// TC02 - Invalid Login
test('TC02 - Verify Login with Invalid Credentials', async ({
    page,
    invalidLoginActions
}) => {

    const data = await getExcelData('Invalid_login', 'TestCaseID', 'TC02');

    await test.step('Perform Invalid Login', async () => {

        await invalidLoginActions.performInvalidLogin(
            data.Username,
            data.Password
        );

    });

    await test.step('Verify Invalid Login Error', async () => {

        await expect(
            page.locator("//div[normalize-space(.)='The given name / password are incorrect. Please, try again.']")
        ).toBeVisible();

        logger.info('TC02 - Invalid Login Verified Successfully');

    });

});
