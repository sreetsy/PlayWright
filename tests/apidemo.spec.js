const {test, expect } = require("@playwright/test");


test("Get request-retrieve data", async({request})=>{
    const response = await request.get("https://jsonplaceholder.typicode.com/users")
    expect(response.ok()).toBeTruthy()
    const body = await response.json()
    expect(body.length).toBeGreaterThan(0)
    console.log(body[0].name)
})


test("Post request-create data", async({request})=>{
    const response = await request.post("https://jsonplaceholder.typicode.com/users",{
       data:
       {
         name:"Sreeraj",
         email:"srt@gmail.com",
         username:"srt123"
       } 
    })
    expect(response.status()).toBe(201)
    const responsebody = await response.json()
    expect(responsebody.name).toBe("Sreeraj")
})