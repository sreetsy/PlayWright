import {test} from "@playwright/test"
import { PoManager } from "../PagesTS/PoManager"
const testData = JSON.parse(JSON.stringify(require("../Utils/PlaceOrderTestData.json"))) 

for(let data of testData)
{
test(`end to end automation of shopping cart application using page object model in type script for the product ${data.productName}`,async({page})=>{
    const pomanager = new PoManager(page)
    // const login = new Login(page)
   const login = pomanager.getLogin()
    await login.goto()
    await login.validLogin(data.username,data.password)
    //const dashboard = new Dashboard(page) 
    const dashboard = pomanager.getDashboard()
    await dashboard.selectProduct(data.productName)
    await dashboard.moveToCart()
    //const cart = new Cart(page)
    const cart = pomanager.getCart()
    await cart.validateCart()
    await cart.clickCheckout()
    //const shipping = new ShippingDetails(page)
    const shipping = pomanager.getShippingDetails()
    await shipping.enterDetails("Sreeraj","AR","673573")
    await shipping.clickContinue()
    //const summary = new Summary(page)
    const summary = pomanager.getSummary()
    await summary.verifySummary()
    await summary.clickFinsihAndVerify()
})}