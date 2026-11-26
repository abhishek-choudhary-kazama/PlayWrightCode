import { test , expect } from "@playwright/test"


test ("Login Test", async ({page})=>{

    const url:string = "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
    await page.goto(url)

    const title:String = await page.title()
    console.log("Print Title"+title)

    await expect(page).toHaveTitle("OrangeHRM")


})

