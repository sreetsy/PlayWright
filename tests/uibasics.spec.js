
const  {test,expect} = require('@playwright/test');
const { parse } = require('node:path');

//older method of writing a tc
test("First Playwright test", async function()
{   
})

//Browser context playwright test
test("Browser context playwright test", async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://www.google.com");
    console.log(await page.title());
    await page.goto("https://www.saucedemo.com/");
    await page.locator("#user-name").fill("standarduser");
    await page.locator("#password").fill("secret_sauce");
    await page.locator("#login-button").click();
    console.log(await page.locator(".error-message-container.error").textContent())
    //Assertions
    await expect(page.locator(".error-message-container.error")).toHaveText("Epic sadface: Username and password do not match any user in this service")
    await expect(page.locator(".error-message-container.error")).toContainText("Epic sadface:")

    //locator define
    const username = page.locator("#user-name")
    const login = page.locator("#login-button")
    await username.fill("")
    await username.fill("standard_user")
    await login.click()
    //print each products in the website
    //1st element print
    console.log(await page.locator(".inventory_item_name").first().textContent())
    //nth element print
    console.log(await page.locator(".inventory_item_name").nth(1).textContent())
    //last element print
    console.log(await page.locator(".inventory_item_name").last(1).textContent())
    //All text contents
    console.log(await page.locator(".inventory_item_name").allTextContents())
    //declare product element
    const product = page.locator(".inventory_item_name")
    //product count
    const count = await product.count()
    const productName = "Sauce Labs Backpack"
    //Add to cart the aboove product
    for(let i = 0;i<count;i++)
    {
      if(await product.nth(i).textContent()===productName)
        {
          await page.locator(".inventory_item").nth(i).locator("text=Add to cart").click()
          break;
        }
    }
    //await page.pause();
})

// Difference b/w double equal and triple equal
// 10 == "10" --> this will return true, beacuse it equal as loose
// 10 === "10" --> this will return false , beacuse it equal as strict (it will check data type also)

//Page playwright test
test("Page playwright test", async({page})=>{ 
    await page.goto("https://www.google.com");
    console.log(await page.title());
    await expect(page).toHaveTitle("Google")
    //await page.pause(); //to wait and open the inspector while running the test
})


test("UI controls", async({page})=>{ 
  await page.goto("https://selenium.qabible.in/index.php");
  //click input form
  await page.locator(".nav-item").nth(1).click()
  //click 'checkbox demo'
  await page.locator(".list-group-item").nth(1).click()
  //click the single checkbox
  await page.locator("#gridCheck").check()


  //Oct 29th missing - need to view recording

  await page.locator(".list-group-item").nth(0).click()
  await page.locator("#single-input-field").fill("hello world")
  await page.locator("#button-one").click()
  await expect(page.locator("#mesage-one")).toHaveText("Your Message : hello world")
  //await page.pause()
})

//child window
test("Child windod and new tab",async({browser})=>{
  const context = await browser.newContext()
  const page = await context.newPage();
  await page.goto("https://www.google.com")
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.evaluate(()=>window.open("https://www.saucedemo.com/"))
  ])
  const newTab = await context.newPage();
  await newTab.goto("https://www.github.com")
  console.log("child window and new tab opened successfully")
  //await page.pause()
})

//code generated  by using codegen tool
//npx playwright codegen https://www.saucedemo.com
test('Codegen test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').click();
  await page.locator('[data-test="firstName"]').click();
  await page.locator('[data-test="firstName"]').press('CapsLock');
  await page.locator('[data-test="firstName"]').fill('S');
  await page.locator('[data-test="firstName"]').press('CapsLock');
  await page.locator('[data-test="firstName"]').fill('Sreeraj');
  await page.locator('[data-test="lastName"]').click();
  await page.locator('[data-test="lastName"]').press('CapsLock');
  await page.locator('[data-test="lastName"]').fill('AR');
  await page.locator('[data-test="postalCode"]').click();
  await page.locator('[data-test="postalCode"]').fill('673573');
  await page.locator('[data-test="continue"]').click();
  await page.locator('[data-test="finish"]').click();
});

test('Special Locators',async({page})=>{
await page.goto("https://selenium.qabible.in/index.php")
await page.getByRole("link",{name:"Input Form"}).click()
await page.getByRole("link",{name:"Checkbox Demo"}).click()
await page.getByLabel("Click on this check box").check()
await page.getByRole("link",{name:"Radio Buttons Demo"}).click()
await page.getByLabel("45 to 60").check()
await page.getByRole("link",{name:"Select Input"}).click()
await page.getByLabel("Select Color").selectOption("Red")
await page.getByRole("link",{name: "Form Submit",exact: true}).click()
await page.getByPlaceholder("First name").fill("Sreeraj")
await page.getByPlaceholder("Last name").fill("AR")
await page.getByPlaceholder("Username").fill("srt")
await page.getByPlaceholder("City").fill("Calicut")
await page.getByPlaceholder("State").fill("Kerala")
await page.getByPlaceholder("Zip").fill("673573")
await page.getByLabel("Agree to terms and conditions").check()
await page.getByRole("button",{name:"Submit form"}).click()
await expect(page.getByText("Form has been submitted successfully!")).toBeVisible()
await page.getByRole("link",{name:"Simple Form Demo"}).click()
await page.getByPlaceholder("Message").fill("Hello world")
await page.getByRole("button",{name:"Show Message"}).click()
await expect(page.getByText("Your Message : Hello world")).toBeVisible()
//await page.pause()
})

const year = 1997
const month = 11
const date = 12

test("Calendar validation",async({page})=>
{
  await page.goto("https://selenium.qabible.in/index.php")
  await page.getByRole("link",{name:"Date Pickers"}).click()
  await page.getByRole("link",{name:"Bootstrap Date Picker"}).click()
  await page.locator("#single-input-field").click()
  await page.locator(".datepicker-days th.datepicker-switch").click()
  await page.locator(".datepicker-months th.datepicker-switch").click()
  //select the year
  while(true){
    const currentDecade = await page.locator(".datepicker-years th.datepicker-switch").textContent()
    const startDecade = parseInt(currentDecade.split('-')[0])
    if(year>=startDecade && year<=startDecade+9)
    {
     break; 
    }
    if(year<startDecade){
    await page.locator(".datepicker-years th.prev").click()
    }
    else
    {
      await page.locator(".datepicker-years th.next").click()
    }
  }
  await page.getByText(year.toString(),{exact:true}).click()
  await page.locator(".month").nth(month-1).click()
  await page.getByText(date.toString(),{exact:true}).click()
  //await page.pause()
})

