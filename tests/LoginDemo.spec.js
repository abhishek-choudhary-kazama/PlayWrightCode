const {test, expect} = require ('playwright/test')

test ("login", async ({page})=>{
 await page.goto("https://www.saucedemo.com/")
 await page.getByLabel('Username').fill('standard_user')
 await page.getByPlaceholder('Password').fill('secret_sauce')
 await page.getByTestId('login-button').click

await expect(page.getByTitle('Products').isVisible())







})