import { test, expect, Locator } from '@playwright/test';


/*test("Check the Logo is visable" , async ({page})=>{


  const URL = "https://demo.nopcommerce.com/";

  await page.goto(URL);

  await expect(page).toHaveURL(URL);

  const logo: Locator = page.getByAltText("nopCommerce demo store");
logo.click()

  await expect(logo).toBeVisible();

 await expect (page.getByAltText("nopCommerce demo store")).toBeVisible();
*/



test("Check the DropDown Values", async ({ page }) => {
    await page.goto("https://automationtesting.co.uk/dropdown.html");

    const DropDown = page.locator("//select[@name='cars']/option");

const DropdownallOptions: string[] =
    (await DropDown.allTextContents()).map(text => text.trim());

console.log(DropdownallOptions);
});


