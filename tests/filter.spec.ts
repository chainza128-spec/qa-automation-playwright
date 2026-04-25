import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { DashboardPage } from '../pages/dashboard.page';
import { user } from '../utils/test-data';

test.beforeEach(async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(user.email, user.password);
});

test('TC014 - Filter by triage', async ({ page }) => {
  const dashboard = new DashboardPage(page);

  await dashboard.applyFilter();
  await expect(dashboard.results.first()).toBeVisible();
});

test('TC041 - Reset filter', async ({ page }) => {
  const dashboard = new DashboardPage(page);

  await dashboard.applyFilter();
  await page.getByRole('button').nth(1).click();

  await expect(dashboard.results.first()).toBeVisible();
});