const {test,expect} = require("@playwright/test");
const {writeExcelfile} = require("../exceldemo")

test("Excel demo",async({page})=>{
    await page.goto("https://selenium.qabible.in/index.php")
    await page.getByRole("link",{name:"Table"}).click()
    await page.getByRole("link",{name:"Table Data Download"}).click()
    //download excel file
    const path = require('path');
    const downloadPromise = page.waitForEvent("download")
    await page.getByRole("button",{name:"Excel"}).click()
    const download = await downloadPromise;
    const savePath = path.join('C:\\Users\\HP\\Downloads', download.suggestedFilename());
    await download.saveAs(savePath);
    //Read and write excel file
    await writeExcelfile(savePath,"Bradley Greer","NewYork") 
    //Upload the edited excel file 
    await page.goto("https://the-internet.herokuapp.com/upload")
    const fileChooserPromise = page.waitForEvent("filechooser")
    await page.getByRole("button",{name:"Choose file"}).click()
    const fileChooser = await fileChooserPromise
    await fileChooser.setFiles(savePath);
    await page.getByRole("button",{name:"Upload"}).click()
    await expect(page.locator(".example")).toContainText("File Uploaded!")
    //await page.pause()
    })
