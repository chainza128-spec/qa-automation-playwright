import { Page } from '@playwright/test';

export class RegisterPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('https://dev.app.agnoshealth.com/ai_dashboard/agnos/sign_up');
    await this.page.waitForLoadState('networkidle');
  }

  async register(email: string, password: string) {
    const inputs = this.page.locator('input');

    await inputs.nth(0).fill(email);
    await inputs.nth(1).fill(password);

    // 👇 รองรับ confirm password
    if (await inputs.count() > 2) {
      await inputs.nth(2).fill(password);
    }

    await this.page.waitForTimeout(1000);

    await this.page.getByRole('button', { name: /sign up|confirm/i }).click();
  }
}