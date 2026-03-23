import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly newTodoInput: Locator;
  readonly todoList: Locator;

  constructor(page: Page) {
    this.page = page;
    // We treat the Todo input as a sort of "login" action for this specific example URL
    this.newTodoInput = page.locator('.new-todo');
    this.todoList = page.locator('.todo-list li');
  }

  async navigate() {
    await this.page.goto('https://demo.playwright.dev/todomvc/');
  }

  async login(taskName: string = 'User Logged In') {
    // Simulating a login by adding a specific item
    await this.newTodoInput.fill(taskName);
    await this.newTodoInput.press('Enter');
  }

  async getTodoCount() {
    return await this.todoList.count();
  }
}
