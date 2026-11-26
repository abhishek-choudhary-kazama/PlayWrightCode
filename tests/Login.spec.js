import { test,expect } from "@playwright/test";

test('Login page',async({page})=>{
await page.goto("https://www.google.com/")
const urlpage= page.url()
console.log('Page Title'+urlpage)


})


