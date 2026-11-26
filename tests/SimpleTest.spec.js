import { test, expect } from "@playwright/test";





test("Verify the Name Testbox", async ({page})=> {

    const URL = ("https://testautomationpractice.blogspot.com/");
    await page.goto(URL);
    await expect(page).toHaveURL(URL);

    const username =  page.locator("#name");
    await page.locator("#name").fill("Abhishek");
    expect(username).toBeVisible();

    const EmailAddress = page.locator("#email");
    await EmailAddress.fill("abhi@gmail.com");
    await expect(EmailAddress).toBeVisible();

    const Address = page.getByText("Address:");
    await Address.fill("Hello My Name Is Abhishek");
    await expect(Address).toBeVisible();

   // await page.getByText('Name').fill("Abhishek");





});