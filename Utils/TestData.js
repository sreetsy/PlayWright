const {test} = require("@playwright/test");
exports.customtest = test.extend({
    testDataForOrder : 
    {
         username : "standard_user",
         password : "secret_sauce",
         productName : "Sauce Labs Backpack"
    }
})