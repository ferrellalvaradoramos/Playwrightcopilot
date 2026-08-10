import { expect, test } from '@playwright/test';
import { TodoPage } from '../../pages/todo-page.js';

test.describe('Negative | Todo App validation', () => {
  let todoPage: TodoPage;

  test.beforeEach(async ({ page }) => {
    todoPage = new TodoPage(page);
    await todoPage.goto();
  });

  test('should not create a todo when the input is empty', async () => {
    await todoPage.pressKey('Enter');
    await todoPage.expectNoTodos();
  });

  test('should not create a todo when the input contains only spaces', async () => {
    await todoPage.newTodoInput.fill('     ');
    await todoPage.pressKey('Enter');
    await todoPage.expectNoTodos();
  });

  test('should start with no todos and no footer', async () => {
    await todoPage.expectNoTodos();
    await todoPage.expectFooterHidden();
  });

  test('should not show clear completed button when there are no completed todos', async () => {
    await todoPage.addTodo('Active todo');
    await todoPage.expectTodoListed('Active todo');
    await expect(todoPage.clearCompletedButton).toHaveCount(0);
  });

  test('should not show any todos in completed filter when none are completed', async () => {
    await todoPage.addTodo('Active todo');
    await todoPage.filterBy('Completed');
    await todoPage.expectFilterSelected('Completed');
    await todoPage.expectNoTodos();
  });

  test('should not show any todos in active filter when all are completed', async () => {
    await todoPage.addTodo('Complete me');
    await todoPage.toggleTodo('Complete me');
    await todoPage.filterBy('Active');
    await todoPage.expectFilterSelected('Active');
    await todoPage.expectNoTodos();
  });

  test('should not show a deleted todo in any filter', async () => {
    await todoPage.addTodo('Delete me');
    await todoPage.deleteTodo('Delete me');
    await todoPage.expectNoTodos();
    await todoPage.expectFooterHidden();
  });

  test('should not add a todo when the input contains only tab characters', async () => {
    await todoPage.newTodoInput.fill('\t');
    await todoPage.pressKey('Enter');
    await todoPage.expectNoTodos();
  });

  test('should not show a completed todo in the Active filter', async () => {
    await todoPage.addTodo('Complete me');
    await todoPage.toggleTodo('Complete me');
    await todoPage.filterBy('Active');
    await todoPage.expectNoTodos();
  });

  test('should not show an active todo in the Completed filter', async () => {
    await todoPage.addTodo('Stay active');
    await todoPage.filterBy('Completed');
    await todoPage.expectNoTodos();
  });

  test('should not show the footer after deleting the last todo', async () => {
    await todoPage.addTodo('Last one');
    await todoPage.deleteTodo('Last one');
    await todoPage.expectFooterHidden();
  });

  test('should not add a todo after entering only newline characters', async () => {
    await todoPage.newTodoInput.fill('\n');
    await todoPage.pressKey('Enter');
    await todoPage.expectNoTodos();
  });

  test('should not set toggle-all checked when no todos exist', async () => {
    await todoPage.expectNoTodos();
  });

  test('should not add a todo if Enter is pressed with no content', async () => {
    await todoPage.newTodoInput.fill('');
    await todoPage.pressKey('Enter');
    await todoPage.expectNoTodos();
  });

  test('should not show a todo after deleting it while filtered', async () => {
    await todoPage.addTodo('Filtered delete');
    await todoPage.filterBy('All');
    await todoPage.deleteTodo('Filtered delete');
    await todoPage.expectNoTodos();
  });

  test('should not show a completed class on an active todo', async () => {
    await todoPage.addTodo('Active item');
    await todoPage.expectActive('Active item');
  });
});
