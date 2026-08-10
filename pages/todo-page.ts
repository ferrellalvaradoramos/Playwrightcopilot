import { expect, Page } from '@playwright/test';

export class TodoPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  get newTodoInput() {
    return this.page.locator('.new-todo');
  }

  get todoItems() {
    return this.page.locator('.todo-list li[data-testid="todo-item"]');
  }

  get footer() {
    return this.page.locator('.footer');
  }

  get toggleAll() {
    return this.page.locator('.toggle-all');
  }

  get clearCompletedButton() {
    return this.page.locator('.clear-completed');
  }

  async goto() {
    await this.page.goto('https://demo.playwright.dev/todomvc');
    await expect(this.newTodoInput).toBeVisible();
  }

  async expectTitle() {
    await expect(this.page).toHaveTitle(/todo/i);
  }

  async addTodo(item: string) {
    await this.newTodoInput.fill(item);
    await this.newTodoInput.press('Enter');
  }

  async addTodos(items: string[]) {
    for (const item of items) {
      await this.addTodo(item);
    }
  }

  todoLocator(item: string) {
    return this.page.locator('.todo-list li', { hasText: item });
  }

  async expectTodoListed(item: string) {
    await expect(this.todoLocator(item)).toBeVisible();
  }

  async expectTodoNotListed(item: string) {
    await expect(this.todoLocator(item)).toHaveCount(0);
  }

  async deleteTodo(item: string) {
    const todo = this.todoLocator(item);
    await todo.hover();
    await todo.locator('button.destroy').click();
  }

  async toggleTodo(item: string) {
    await this.todoLocator(item).locator('input.toggle').click();
  }

  async expectCompleted(item: string) {
    await expect(this.todoLocator(item)).toHaveClass(/completed/);
  }

  async expectActive(item: string) {
    await expect(this.todoLocator(item)).not.toHaveClass(/completed/);
  }

  async toggleAllTodos() {
    await this.toggleAll.click();
  }

  async filterBy(name: 'All' | 'Active' | 'Completed') {
    await this.page.locator('.filters a', { hasText: name }).click();
  }

  async expectFilterSelected(name: 'All' | 'Active' | 'Completed') {
    await expect(this.page.locator('.filters a', { hasText: name })).toHaveClass(/selected/);
  }

  async clearCompleted() {
    await this.clearCompletedButton.click();
  }

  async expectCount(expected: number) {
    await expect(this.page.locator('.todo-count strong')).toHaveText(String(expected));
  }

  async expectNoTodos() {
    await expect(this.todoItems).toHaveCount(0);
  }

  async expectFooterHidden() {
    await expect(this.footer).toHaveCount(0);
  }

  async expectTodoCountVisible() {
    await expect(this.page.locator('.todo-count')).toBeVisible();
  }

  async pressKey(key: string) {
    await this.newTodoInput.press(key);
  }

  async editTodo(currentText: string, newText: string) {
    const item = this.todoLocator(currentText);
    await item.locator('label[data-testid="todo-title"]').dblclick();
    const editInput = item.locator('input.edit');
    await expect(editInput).toBeVisible();
    await editInput.fill(newText);
    await editInput.press('Enter');
  }
}
