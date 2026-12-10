const {test,expect} = require("@playwright/test");
//const Login = require("../Pages/Login");
const { log } = require("node:console");
//const Dashboard = require("../Pages/Dashboard");
//const Cart = require("../Pages/Cart");
//const ShippingDetails = require("../Pages/ShippingDetails");
//const Summary = require("../Pages/Summary");
const PoManager = require("../Pages/PoManager");
const { customtest } = require("../Utils/TestData");
const testData = JSON.parse(JSON.stringify(require("../Utils/PlaceOrderTestData.json")))
//const username = "standard_user"
//const password = "secret_sauce"
//const productName = "Sauce Labs Backpack"
const firstname = "Sreeraj"
const lastname = "AR"
const pincode = "673573"

//test data transfer from 'PlaceOrderTestData.json' file
for(let data of testData)
{
test(`End-to-End testing of shopping cart application using Page Object Model - for ${data.productName}`,async({page})=>
{  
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
    await shipping.enterDetails(firstname,lastname,pincode)
    await shipping.clickContinue()
    //const summary = new Summary(page)
    const summary = pomanager.getSummary()
    await summary.verifySummary()
    await summary.clickFinsihAndVerify()
})
}

//test data transfer from 'TestData.js' file
customtest("customized testcase",async({page,testDataForOrder})=>{
    const pomanager = new PoManager(page)
    const login = pomanager.getLogin()
    await login.goto()
    await login.validLogin(testDataForOrder.username,testDataForOrder.password)
    const dashboard = pomanager.getDashboard()
    await dashboard.selectProduct(testDataForOrder.productName)
    await dashboard.moveToCart()
    const cart = pomanager.getCart()
    await cart.validateCart()
    await cart.clickCheckout()
})