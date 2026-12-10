const { devices } = require("@playwright/test")


const config = ({
  testDir : "./tests",
  //retries: 1,
  timeout : 40*1000,
  expect : 
  {
    timeout : 30*1000
  },
  reporter : "html",
  projects:[
  {
    name:"Safari",
  use : 
  {
  browserName : "webkit",
  headless : true,
  screenshot: "only-on-failure",
  video: "on",
  trace: "on"
  }
},
{
    name:"Chrome",
  use : 
  {
  browserName : "chromium",
  headless : false,
  screenshot: "on",
  video: "on",
  trace: "on",
  //viewport:{width:720,height:720},
  //...devices["iPhone 11"],
  ignoreHttpsError:true, // To ignore ssl error
  permissions : ["geolocation"] // it allows the site to know our locations
  }
}
]
})
module.exports = config