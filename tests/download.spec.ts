import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { DashboardPage } from '../pages/dashboard.page';
import { user } from '../utils/test-data';

test.beforeEach(async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(user.email, user.password);
});

test('TC018 - Download file', async ({ page }) => {
  const dashboard = new DashboardPage(page);

  await dashboard.download();

  await expect(page.locator('body')).toBeVisible();
});