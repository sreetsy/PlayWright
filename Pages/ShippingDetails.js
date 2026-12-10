class ShippingDetails
{
    constructor(page)
    {
      this.page = page
      this.firstName = page.locator("#first-name")
      this.lastName = page.locator("#last-name")
      this.pinCode = page.locator("#postal-code")
      this.contineuBtn = page.locator("#continue")
    }
    async enterDetails(fName,lName,pin)
    {
    await this.firstName.fill(fName)
    await this.lastName .fill(lName)
    await this.pinCode.fill(pin)
    }
    async clickContinue()
    {
        await this.contineuBtn.click()
    }
}
module.exports = ShippingDetails