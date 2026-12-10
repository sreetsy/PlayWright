const {test,expect} = require("@playwright/test");

test("Client App Login with Special locators",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.getByLabel("Username").fill("standard_user")
    await page.getByLabel("Password").fill("secret_sauce")
    await page.getByRole("button",{name:"Login"}).click()
    await page.waitForLoadState("networkidle")
    await page.getByLabel("Swag Labs").isVisible()
    console.log(await page.locator(".inventory_item_name").allTextContents())
    const product = page.locator(".inventory_item_name")
    const productName = "Sauce Labs Backpack"
    const count = await product.count()
    for(let i = 0;i<count;i++)
    {
        if(await product.nth(i).textContent()===productName)
        {
         await page.locator(".inventory_item").nth(i).getByRole("button",{name:"Add to cart"}).click()
         break;
        }
    }
    await page.getByLabel("Cart, 1 items").click()
    await expect(page.getByRole("button",{name:productName})).toBeVisible()
    await page.getByText("Checkout").click()
    await page.getByLabel("First Name").fill("Sreeraj")
    await page.getByLabel("Last Name").fill("AR")
    await page.getByLabel("Zip/Postal Code").fill("673573")
    await page.getByText("continue").click()
    await page.getByText(productName).waitFor()
    //print item value
    await expect(page.getByText("Item total")).toBeVisible()
    console.log(await page.locator(".summary_subtotal_label").textContent())
    await page.getByText("Finish").click()
    await expect(page.getByText("Thank you for your order!")).toBeVisible() 
   // await page.pause()
})