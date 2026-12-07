
class BasePage {

    constructor(page) {
        this.page = page;
    }

    // Navigation
    async navigateToHomePage() {
        await this.page.goto('/');
    }

    async navigateTo(url) {
        await this.page.goto(url);
    }

    async reloadPage() {
        await this.page.reload();
    }

    // Click actions
    async clickElement(locator) {
        await locator.click();
    }

    async doubleClickElement(locator) {
        await locator.dblclick();
    }

    // Text actions
    async enterText(locator, value) {
        await locator.fill(value == null ? '' : String(value));
    }

    async clearField(locator) {
        await locator.clear();
    }

    async getElementText(locator) {
        return (await locator.textContent())?.trim();
    }

    // Element verification
    async isElementVisible(locator) {
        return await locator.isVisible();
    }

    async isElementEnabled(locator) {
        return await locator.isEnabled();
    }

    async waitForElement(locator) {
        await locator.waitFor({ state: 'visible' });
    }

    async waitForElementToDisappear(locator) {
        await locator.waitFor({ state: 'hidden' });
    }

    // Dropdown
    async selectDropdown(locator, value) {
        await locator.selectOption(value);
    }

    // Keyboard
    async pressKey(locator, key) {
        await locator.press(key);
    }

    // Browser information
    async getCurrentURL() {
        return this.page.url();
    }

    async getPageTitle() {
        return await this.page.title();
    }

}

module.exports = { BasePage };
