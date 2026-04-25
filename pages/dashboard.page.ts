import { Page } from '@playwright/test';

export class DashboardPage {
  constructor(private page: Page) {}

  async search(keyword: string) {
    await this.page.locator('input').first().fill(keyword);
    await this.page.keyboard.press('Enter');
  }

  async applyFilter() {
    await this.page.getByRole('button').first().click();
  }

  async download() {
    await this.page.getByText(/download/i).click();
  }

  get results() {
    return this.page.locator('div');
  }
}