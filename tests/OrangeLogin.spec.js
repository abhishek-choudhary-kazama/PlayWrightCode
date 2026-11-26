import {test, expect} from "@playwright/test";


test("Login", async({page})=>{

    const login = await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
     await expect(page).toHaveURL("com/web/index.php/auth/login");

      const user = await page.getByPlaceholder("Username").fill("User");
      await expect(user).toBeVisible();




    






})