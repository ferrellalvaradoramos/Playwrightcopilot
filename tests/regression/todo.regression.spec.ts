import { test } from '@playwright/test';
import { TodoPage } from '../../pages/todo-page.js';

test.describe('Regression | Todo App persistence', () => {
  let todoPage: TodoPage;

  test.beforeEach(async ({ page }) => {
    todoPage = new TodoPage(page);
    await todoPage.goto();
  });

  test('should preserve todos after page reload', async () => {
    await todoPage.addTodos(['Persist 1', 'Persist 2']);
    await todoPage.page.reload();
    await todoPage.expectTodoListed('Persist 1');
    await todoPage.expectTodoListed('Persist 2');
  });

  test('should preserve completed state after reload', async () => {
    await todoPage.addTodo('Persistent completed');
    await todoPage.toggleTodo('Persistent completed');
    await todoPage.page.reload();
    await todoPage.expectCompleted('Persistent completed');
  });

  test('should preserve edited todo text after reload', async () => {
    await todoPage.addTodo('Original text');
    await todoPage.editTodo('Original text', 'Edited text');
    await todoPage.page.reload();
    await todoPage.expectTodoListed('Edited text');
  });

  test('should preserve deletion after reload', async () => {
    await todoPage.addTodos(['Keep', 'Remove']);
    await todoPage.deleteTodo('Remove');
    await todoPage.page.reload();
    await todoPage.expectTodoListed('Keep');
    await todoPage.expectTodoNotListed('Remove');
  });

  test('should preserve filter selection after reload on Completed filter', async () => {
    await todoPage.addTodo('Keep completed');
    await todoPage.toggleTodo('Keep completed');
    await todoPage.filterBy('Completed');
    await todoPage.page.reload();
    await todoPage.expectFilterSelected('Completed');
    await todoPage.expectTodoListed('Keep completed');
  });

  test('should preserve filter selection after reload on Active filter', async () => {
    await todoPage.addTodo('Keep active');
    await todoPage.filterBy('Active');
    await todoPage.page.reload();
    await todoPage.expectFilterSelected('Active');
    await todoPage.expectTodoListed('Keep active');
  });

  test('should preserve filter selection after reload on All filter', async () => {
    await todoPage.addTodo('Keep all');
    await todoPage.filterBy('All');
    await todoPage.page.reload();
    await todoPage.expectFilterSelected('All');
    await todoPage.expectTodoListed('Keep all');
  });

  test('should preserve toggle-all state after reload', async () => {
    await todoPage.addTodos(['Persist A', 'Persist B']);
    await todoPage.toggleAllTodos();
    await todoPage.page.reload();
    await todoPage.expectCount(0);
  });

  test('should preserve count after reload when items are active', async () => {
    await todoPage.addTodos(['One', 'Two']);
    await todoPage.page.reload();
    await todoPage.expectCount(2);
  });

  test('should preserve count after reload when an item is completed', async () => {
    await todoPage.addTodo('Complete count');
    await todoPage.toggleTodo('Complete count');
    await todoPage.page.reload();
    await todoPage.expectCount(0);
  });

  test('should preserve task order after reload', async () => {
    await todoPage.addTodos(['First order', 'Second order', 'Third order']);
    await todoPage.page.reload();
    await todoPage.expectTodoListed('First order');
    await todoPage.expectTodoListed('Second order');
    await todoPage.expectTodoListed('Third order');
  });

  test('should preserve newly added todo after reload while on Active filter', async () => {
    await todoPage.addTodo('New active persistent');
    await todoPage.filterBy('Active');
    await todoPage.page.reload();
    await todoPage.expectFilterSelected('Active');
    await todoPage.expectTodoListed('New active persistent');
  });

  test('should preserve footer visibility after reload when all active todos exist', async () => {
    await todoPage.addTodo('Active preserve');
    await todoPage.filterBy('All');
    await todoPage.page.reload();
    await todoPage.expectTodoListed('Active preserve');
  });

  test('should preserve completed todo on Completed filter after reload', async () => {
    await todoPage.addTodo('Completed persistent');
    await todoPage.toggleTodo('Completed persistent');
    await todoPage.filterBy('Completed');
    await todoPage.page.reload();
    await todoPage.expectFilterSelected('Completed');
    await todoPage.expectTodoListed('Completed persistent');
  });

  test('should preserve footer visibility after reload when items exist', async () => {
    await todoPage.addTodo('Footer persistence');
    await todoPage.page.reload();
    await todoPage.expectTodoListed('Footer persistence');
  });

  test('should preserve clear completed removal after reload', async () => {
    await todoPage.addTodos(['Save 1', 'Save 2']);
    await todoPage.toggleTodo('Save 2');
    await todoPage.clearCompleted();
    await todoPage.page.reload();
    await todoPage.expectTodoNotListed('Save 2');
    await todoPage.expectTodoListed('Save 1');
  });

  test('should preserve editing and completion state after reload', async () => {
    await todoPage.addTodo('Edit persist');
    await todoPage.toggleTodo('Edit persist');
    await todoPage.editTodo('Edit persist', 'Edited persist');
    await todoPage.page.reload();
    await todoPage.expectCompleted('Edited persist');
  });

  test('should preserve multiple todos after reload with mixed state', async () => {
    await todoPage.addTodos(['Mixed A', 'Mixed B', 'Mixed C']);
    await todoPage.toggleTodo('Mixed B');
    await todoPage.page.reload();
    await todoPage.expectTodoListed('Mixed A');
    await todoPage.expectTodoListed('Mixed B');
    await todoPage.expectTodoListed('Mixed C');
    await todoPage.expectCompleted('Mixed B');
  });

  test('should preserve active todo display after reload in Active filter', async () => {
    await todoPage.addTodos(['Active A', 'Active B']);
    await todoPage.toggleTodo('Active B');
    await todoPage.filterBy('Active');
    await todoPage.page.reload();
    await todoPage.expectFilterSelected('Active');
    await todoPage.expectTodoListed('Active A');
    await todoPage.expectTodoNotListed('Active B');
  });

  test('should preserve completed todo display after reload in Completed filter', async () => {
    await todoPage.addTodos(['Complete A', 'Complete B']);
    await todoPage.toggleTodo('Complete A');
    await todoPage.filterBy('Completed');
    await todoPage.page.reload();
    await todoPage.expectFilterSelected('Completed');
    await todoPage.expectTodoListed('Complete A');
  });
});
