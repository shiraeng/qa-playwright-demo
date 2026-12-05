import { test, expect } from '@playwright/test';

test.describe('TodoMVC', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/todomvc');
  });

  test('adds a new todo item', async ({ page }) => {
    const input = page.getByPlaceholder('What needs to be done?');
    await input.fill('Write a test');
    await input.press('Enter');

    await expect(page.getByTestId('todo-title')).toHaveText(['Write a test']);
  });

  test('does not add an empty todo item', async ({ page }) => {
    const input = page.getByPlaceholder('What needs to be done?');
    await input.press('Enter');

    await expect(page.getByTestId('todo-title')).toHaveCount(0);
  });

  test('marks a todo item as completed', async ({ page }) => {
    const input = page.getByPlaceholder('What needs to be done?');
    await input.fill('Finish the report');
    await input.press('Enter');

    await page.getByTestId('todo-item').getByRole('checkbox').check();

    await expect(page.getByTestId('todo-item')).toHaveClass(/completed/);
  });
});
