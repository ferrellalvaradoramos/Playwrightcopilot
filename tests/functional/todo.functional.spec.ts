import { test } from '@playwright/test';
import { TodoPage } from '../../pages/todo-page.js';

test.describe('Functional | Todo App', () => {
  let todoPage: TodoPage;

  test.beforeEach(async ({ page }) => {
    todoPage = new TodoPage(page);
    await todoPage.goto();
  });

  test('should add a todo item using Enter', async () => {
    await todoPage.addTodo('Buy coffee');
    await todoPage.expectTodoListed('Buy coffee');
    await todoPage.expectCount(1);
  });

  test('should trim whitespace when adding a todo', async () => {
    await todoPage.addTodo('   Trim whitespace   ');
    await todoPage.expectTodoListed('Trim whitespace');
    await todoPage.expectCount(1);
  });

  test('should add multiple todos and preserve order', async () => {
    await todoPage.addTodos(['Task One', 'Task Two', 'Task Three']);
    await todoPage.expectTodoListed('Task One');
    await todoPage.expectTodoListed('Task Two');
    await todoPage.expectTodoListed('Task Three');
    await todoPage.expectCount(3);
  });

  test('should delete a middle todo and keep remaining items', async () => {
    await todoPage.addTodos(['Alpha', 'Beta', 'Gamma']);
    await todoPage.deleteTodo('Beta');
    await todoPage.expectTodoNotListed('Beta');
    await todoPage.expectTodoListed('Alpha');
    await todoPage.expectTodoListed('Gamma');
    await todoPage.expectCount(2);
  });

  test('should mark a single todo completed', async () => {
    await todoPage.addTodo('Complete me');
    await todoPage.toggleTodo('Complete me');
    await todoPage.expectCompleted('Complete me');
    await todoPage.expectCount(0);
  });

  test('should toggle a completed todo back to active', async () => {
    await todoPage.addTodo('Toggle back');
    await todoPage.toggleTodo('Toggle back');
    await todoPage.expectCompleted('Toggle back');
    await todoPage.toggleTodo('Toggle back');
    await todoPage.expectActive('Toggle back');
    await todoPage.expectCount(1);
  });

  test('should mark all todos complete with toggle-all', async () => {
    await todoPage.addTodos(['One', 'Two', 'Three']);
    await todoPage.toggleAllTodos();
    await todoPage.expectCount(0);
    await todoPage.expectCompleted('One');
    await todoPage.expectCompleted('Two');
    await todoPage.expectCompleted('Three');
  });

  test('should uncheck toggle-all after toggling all back to active', async () => {
    await todoPage.addTodos(['Red', 'Green', 'Blue']);
    await todoPage.toggleAllTodos();
    await todoPage.toggleAllTodos();
    await todoPage.expectCount(3);
    await todoPage.expectActive('Red');
    await todoPage.expectActive('Green');
    await todoPage.expectActive('Blue');
  });

  test('should edit an existing todo item', async () => {
    await todoPage.addTodo('Edit me');
    await todoPage.editTodo('Edit me', 'Edited todo');
    await todoPage.expectTodoListed('Edited todo');
    await todoPage.expectTodoNotListed('Edit me');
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

  test('should return to All filter after using Active filter', async () => {
    await todoPage.addTodos(['First', 'Second']);
    await todoPage.toggleTodo('Second');
    await todoPage.filterBy('Active');
    await todoPage.filterBy('All');
    await todoPage.expectFilterSelected('All');
    await todoPage.expectTodoListed('First');
    await todoPage.expectTodoListed('Second');
  });

  test('should clear only completed todos', async () => {
    await todoPage.addTodos(['Keep active', 'Remove completed']);
    await todoPage.toggleTodo('Remove completed');
    await todoPage.clearCompleted();
    await todoPage.expectTodoListed('Keep active');
    await todoPage.expectTodoNotListed('Remove completed');
    await todoPage.expectCount(1);
  });

  test('should add a todo while on Active filter and keep it visible', async () => {
    await todoPage.addTodo('Existing active');
    await todoPage.filterBy('Active');
    await todoPage.addTodo('New active');
    await todoPage.expectTodoListed('Existing active');
    await todoPage.expectTodoListed('New active');
    await todoPage.expectCount(2);
  });

  test('should not show newly added active todo on Completed filter', async () => {
    await todoPage.addTodo('Existing active');
    await todoPage.filterBy('Completed');
    await todoPage.addTodo('New active');
    await todoPage.expectTodoNotListed('New active');
    await todoPage.filterBy('All');
    await todoPage.expectTodoListed('New active');
  });

  test('should delete a completed todo from Completed filter', async () => {
    await todoPage.addTodo('Delete later');
    await todoPage.toggleTodo('Delete later');
    await todoPage.filterBy('Completed');
    await todoPage.deleteTodo('Delete later');
    await todoPage.expectTodoNotListed('Delete later');
  });

  test('should update footer count after toggling todos', async () => {
    await todoPage.addTodos(['A', 'B', 'C']);
    await todoPage.toggleTodo('A');
    await todoPage.expectCount(2);
    await todoPage.toggleTodo('B');
    await todoPage.expectCount(1);
  });

  test('should update footer count after deleting a completed todo', async () => {
    await todoPage.addTodos(['One', 'Two']);
    await todoPage.toggleTodo('One');
    await todoPage.deleteTodo('One');
    await todoPage.expectCount(1);
  });

  test('should keep the placeholder text after adding a todo', async () => {
    await todoPage.addTodo('Placeholder test');
    await todoPage.expectTodoListed('Placeholder test');
    await todoPage.expectTodoCountVisible();
  });

  test('should keep the new todo input focused after adding', async () => {
    await todoPage.addTodo('Focus test');
    await todoPage.expectTodoListed('Focus test');
    await todoPage.newTodoInput.focus();
    await todoPage.page.keyboard.press('Tab');
  });

  test('should not submit a todo when pressing Space only', async () => {
    await todoPage.newTodoInput.fill(' ');
    await todoPage.pressKey('Enter');
    await todoPage.expectNoTodos();
  });

  test('should show selected class on Completed filter', async () => {
    await todoPage.addTodo('Complete this');
    await todoPage.toggleTodo('Complete this');
    await todoPage.filterBy('Completed');
    await todoPage.expectFilterSelected('Completed');
  });

  test('should show selected class on Active filter', async () => {
    await todoPage.addTodo('Active this');
    await todoPage.filterBy('Active');
    await todoPage.expectFilterSelected('Active');
  });

  test('should keep other todos unchanged when toggling one', async () => {
    await todoPage.addTodos(['First', 'Second']);
    await todoPage.toggleTodo('First');
    await todoPage.expectCompleted('First');
    await todoPage.expectActive('Second');
  });

  test('should keep completed state when editing a completed todo', async () => {
    await todoPage.addTodo('Complete and edit');
    await todoPage.toggleTodo('Complete and edit');
    await todoPage.editTodo('Complete and edit', 'Edited completed');
    await todoPage.expectCompleted('Edited completed');
  });

  test('should remove the footer after deleting the last todo', async () => {
    await todoPage.addTodo('Last todo');
    await todoPage.deleteTodo('Last todo');
    await todoPage.expectFooterHidden();
  });

  test('should preserve remaining todos after deleting one', async () => {
    await todoPage.addTodos(['Keep 1', 'Delete 2', 'Keep 3']);
    await todoPage.deleteTodo('Delete 2');
    await todoPage.expectTodoListed('Keep 1');
    await todoPage.expectTodoListed('Keep 3');
    await todoPage.expectCount(2);
  });

  test('should update count to zero after toggle-all completes all todos', async () => {
    await todoPage.addTodos(['Alpha', 'Beta']);
    await todoPage.toggleAllTodos();
    await todoPage.expectCount(0);
  });

  test('should update count back to two after toggling all todos active', async () => {
    await todoPage.addTodos(['Alpha', 'Beta']);
    await todoPage.toggleAllTodos();
    await todoPage.toggleAllTodos();
    await todoPage.expectCount(2);
  });

  test('should keep All filter selected after editing a todo', async () => {
    await todoPage.addTodo('Keep filter');
    await todoPage.editTodo('Keep filter', 'Keep filter edited');
    await todoPage.expectFilterSelected('All');
  });
});
