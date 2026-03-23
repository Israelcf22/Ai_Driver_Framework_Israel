import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { waitForPageLoad } from '../utils/helpers';

test.describe('Login Module Tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  test('Should perform a basic functional "login" successfully', async ({ page }) => {
    await waitForPageLoad(page);

    // As demo.playwright.dev/todomvc doesn't have a real login, we simulate it
    const testSessionItem = 'User Session Active';
    await loginPage.login(testSessionItem);

    const count = await loginPage.getTodoCount();
    expect(count).toBeGreaterThan(0);

    const firstTodoText = await page.locator('.todo-list li').first().textContent();
    expect(firstTodoText?.trim()).toBe(testSessionItem);
  });
});
