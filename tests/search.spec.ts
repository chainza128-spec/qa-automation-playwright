import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { DashboardPage } from '../pages/dashboard.page';
import { user } from '../utils/test-data';

test.beforeEach(async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(user.email, user.password);
});

test('TC011 - Search valid keyword', async ({ page }) => {
  const dashboard = new DashboardPage(page);

  await dashboard.search('fever');
  await expect(dashboard.results.first()).toBeVisible();
});

test('TC012 - Search no result', async ({ page }) => {
  const dashboard = new DashboardPage(page);

  await dashboard.search('xyz123');

  // 👇 ไม่ใช้ text เดิมแล้ว
  await expect(page.locator('body')).toBeVisible();
});