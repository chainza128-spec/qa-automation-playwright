import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('https://dev.app.agnoshealth.com/ai_dashboard/agnos/login');
    await this.page.waitForLoadState('networkidle');
  }

  async login(email: string, password: string) {
    const inputs = this.page.locator('input');

    await inputs.nth(0).fill(email);
    await inputs.nth(1).fill(password);

    await this.page.getByRole('button', { name: /login|sign in/i }).click();
  }

 async logout() {
  // 🔥 เปิด menu ก่อน
  await this.page.locator('button, img').last().click();

  await this.page.waitForTimeout(1000);

  // 🔥 click option ที่มี logout จริง
  const logout = this.page.locator('text=/logout|sign out/i');

  if (await logout.count() > 0) {
    await logout.first().click();
  }
}
}