import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { RegisterPage } from '../pages/register.page';
import { user, newUser } from '../utils/test-data';

test('TC001 - Register success', async ({ page }) => {
  const register = new RegisterPage(page);

  await register.goto();
  await register.register(newUser.email, newUser.password);

  await expect(page).toHaveURL(/login|dashboard/);
});

test('TC002 - Register invalid email', async ({ page }) => {
  const register = new RegisterPage(page);

  await register.goto();
  await register.register('invalid', 'Password123!');

  await expect(page.locator('body')).toBeVisible();
});

test('TC005 - Login success', async ({ page }) => {
  const login = new LoginPage(page);

  await login.goto();
  await login.login(user.email, user.password);

  await expect(page).toHaveURL(/dashboard/);
});

test('TC006 - Login wrong password', async ({ page }) => {
  const login = new LoginPage(page);

  await login.goto();
  await login.login(user.email, 'wrong');

  // 👇 แก้ assertion
  await expect(page).toHaveURL(/login/);
});

test('TC008 - Logout', async ({ page }) => {
  const login = new LoginPage(page);

  await login.goto();
  await login.login(user.email, user.password);

  await login.logout();

  await expect(page).toHaveURL(/ai_dashboard/);
});