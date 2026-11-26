

const{test,expect, chromium}=require ('@playwright/test');

test("Open the google page and check the title",async({page})=>{

   await page.goto("https://www.google.com/");
    const PageTitle = await page.title()
    console.log("This is a title",PageTitle)

    const PageUrl =page.url()
    console.log("This is a URL", PageUrl)
    await expect(page).toHaveTitle(/Google/);
}

)