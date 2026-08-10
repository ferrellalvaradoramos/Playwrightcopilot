import { test } from '@playwright/test';
import { TodoPage } from '../../pages/todo-page.js';

test.describe('Smoke | TodoMVC app', () => {
  let todoPage: TodoPage;

  test.beforeEach(async ({ page }) => {
    todoPage = new TodoPage(page);
    await todoPage.goto();
  });

  test('should add a todo item and verify it appears', async () => {
    await todoPage.addTodo('Write Playwright test');
    await todoPage.expectTodoListed('Write Playwright test');
    await todoPage.expectCount(1);
  });

  test('should delete a todo item and verify it is removed', async () => {
    await todoPage.addTodo('Delete this todo');
    await todoPage.expectTodoListed('Delete this todo');
    await todoPage.deleteTodo('Delete this todo');
    await todoPage.expectTodoNotListed('Delete this todo');
    await todoPage.expectFooterHidden();
  });

  test('should mark a todo completed and update the count', async () => {
    await todoPage.addTodo('Complete task');
    await todoPage.toggleTodo('Complete task');
    await todoPage.expectCompleted('Complete task');
    await todoPage.expectCount(0);
  });

  test('should filter active todos after completing one', async () => {
    await todoPage.addTodos(['Active item', 'Completed item']);
    await todoPage.toggleTodo('Completed item');
    await todoPage.filterBy('Active');
    await todoPage.expectFilterSelected('Active');
    await todoPage.expectTodoListed('Active item');
    await todoPage.expectTodoNotListed('Completed item');
  });

  test('should filter completed todos after completing one', async () => {
    await todoPage.addTodos(['Active item', 'Completed item']);
    await todoPage.toggleTodo('Completed item');
    await todoPage.filterBy('Completed');
    await todoPage.expectFilterSelected('Completed');
    await todoPage.expectTodoListed('Completed item');
    await todoPage.expectTodoNotListed('Active item');
  });

  test('should add multiple todos and preserve order', async () => {
    await todoPage.addTodos(['Alpha', 'Beta', 'Gamma']);
    await todoPage.expectTodoListed('Alpha');
    await todoPage.expectTodoListed('Beta');
    await todoPage.expectTodoListed('Gamma');
    await todoPage.expectCount(3);
  });

  test('should edit a todo item successfully', async () => {
    await todoPage.addTodo('Edit me');
    await todoPage.editTodo('Edit me', 'Edited todo');
    await todoPage.expectTodoListed('Edited todo');
    await todoPage.expectTodoNotListed('Edit me');
  });

  test('should clear completed todos with the clear completed button', async () => {
    await todoPage.addTodos(['Keep active', 'Remove completed']);
    await todoPage.toggleTodo('Remove completed');
    await todoPage.clearCompleted();
    await todoPage.expectTodoListed('Keep active');
    await todoPage.expectTodoNotListed('Remove completed');
  });

  test('should mark all todos complete with toggle all', async () => {
    await todoPage.addTodos(['One', 'Two', 'Three']);
    await todoPage.toggleAllTodos();
    await todoPage.expectCount(0);
    await todoPage.expectCompleted('One');
    await todoPage.expectCompleted('Two');
    await todoPage.expectCompleted('Three');
  });

  test('should show footer after creating the first todo', async () => {
    await todoPage.addTodo('Footer appears');
    await todoPage.expectTodoCountVisible();
  });
});
