const {test, expect} = require("@playwright/test");

test("Popup validation",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await expect(page.locator(".error-message-container.error")).toBeHidden()
    await page.locator("#login-button").click()
    await expect(page.locator(".error-message-container.error")).toBeVisible()
    //Alerts
    await page.goto("https://selenium.qabible.in/index.php")
    await page.getByRole("link",{name:"Alerts and Modals"}).click()
    await page.getByRole("link",{name:"Javascript Alert"}).click()
    page.once("dialog",async dialog=>{
        await page.waitForTimeout(3000)
        await dialog.accept()
        //await dialog.dismiss() -- for cancel the alert
    })
    await page.getByRole("link",{name:"Others"}).hover()
    await page.goto("https://demoqa.com/frames")
    const framepage = page.frameLocator("#frame1")
    console.log(await framepage.locator("#sampleHeading").textContent())
    await expect(framepage.locator("#sampleHeading")).toHaveText("This is a sample page")
     await page.goto("https://selenium.qabible.in/index.php")
    await page.getByRole("link",{name:"Alerts and Modals"}).click()
    await page.getByRole("link",{name:"Javascript Alert"}).click()
    await page.getByRole("button",{name:"Click for Prompt Box"}).click()
    page.once("dialog",async dialog=>{
        await dialog.accept("Hello Sreeraj") 
        console.log(dialog.message())
    })
    await page.getByRole("button",{name:"Click for Prompt Box"}).click()
    //await page.pause()
})
test("Prompt dialog box", async({page})=>{
    await page.goto("https://selenium.qabible.in/index.php")
    await page.getByRole("link",{name:"Alerts and Modals"}).click()
    await page.getByRole("link",{name:"Javascript Alert"}).click()
    page.once("dialog",async dialog=>{
        await dialog.accept("Hello Sreeraj") 
        console.log(dialog.message())
    })
    await page.getByRole("button",{name:"Click for Prompt Box"}).click()
    //await page.pause()
})

//Screenshots
test("Screenshot",async({page})=>
{
    await page.goto("https://www.saucedemo.com/")
    await expect(page.locator(".error-message-container.error")).toBeHidden()
    await page.locator("#login-button").click()
    await page.locator(".error-message-container.error").screenshot({path:'error.png'})
    await expect(page.locator(".error-message-container.error")).toBeVisible()
    await page.screenshot({path:'error1.png'}) //screenshot of page
})

//Visual comparison
test("Visual comparison",async({page})=>
{
    await page.goto("https://www.saucedemo.com/")
    expect(await page.screenshot()).toMatchSnapshot("saucedemo.png")
})
