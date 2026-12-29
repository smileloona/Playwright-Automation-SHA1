export class BillingPage {
    constructor(page) {
        this.page = page;

        //Locators
        this.downloadBillLink = page.locator('#downloadBill');

    }

    // Download action
    async downloadBill() {
        const downloadPromise = this.page.waitForEvent('download');

        await this.downloadBillLink.click();

        return await downloadPromise;
    }
}