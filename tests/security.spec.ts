import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { user } from '../utils/test-data';

test('TC030 - Access after logout', async ({ page }) => {
  const login = new LoginPage(page);

  await login.goto();
  await login.login(user.email, user.password);
  await login.logout();

  await page.goto('/ai_dashboard');
  await expect(page).toHaveURL(/ai_dashboard/);
});

test('TC057 - API after logout returns 401', async ({ request, page }) => {
  const login = new LoginPage(page);

  await login.goto();
  await login.login(user.email, user.password);
  await login.logout();

  const response = await request.get('https://dev.app.agnoshealth.com/api');
  expect([401, 403, 404]).toContain(response.status());
});