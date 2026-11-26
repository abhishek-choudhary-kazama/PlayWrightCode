const { test, expect } = require('@playwright/test');

test('OrangeHRM login succeeds with valid credentials', async ({ page }) => {
  const loginUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';

  await page.goto(loginUrl);

  await expect(page).toHaveTitle('OrangeHRM');
  await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();
  await expect(page.getByPlaceholder('Username')).toBeVisible();
  await expect(page.getByPlaceholder('Password')).toBeVisible();

  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByRole('heading', { name: 'Dashboard', level: 6 })).toBeVisible();
  await expect(page).toHaveURL(/\/dashboard\/index$/);
});
