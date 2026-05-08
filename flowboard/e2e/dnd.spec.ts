import { test, expect } from '@playwright/test'

// Requirement: Dropping a card moves it to the target column
// Scenario: Drop card onto a different column

test.beforeEach(async ({ page }) => {
  // Start from a clean state — clear persisted store
  await page.addInitScript(() => localStorage.clear())
  await page.goto('/')
})

test('drag card from Todo to Done — card appears in Done, absent from Todo', async ({ page }) => {
  // ─── Arrange — create a board ──────────────────────────────────────────────

  await page.getByRole('button', { name: /\+ Create Board/i }).click()
  const dialog = page.getByRole('dialog')
  await dialog.getByPlaceholder(/e\.g\. Q4 Marketing Sprint/i).fill('E2E Test Board')
  await dialog.getByRole('button', { name: /^Create Board$/i }).click()

  // Wait for board view with all three columns
  await expect(page.getByText('Todo')).toBeVisible()
  await expect(page.getByText('Done')).toBeVisible()

  // Add a task to the Todo column
  // Find the "+ Add Task" button inside the Todo column area
  const todoColumn = page.locator('.w-72', { hasText: 'Todo' }).first()
  await todoColumn.getByRole('button', { name: /\+ Add Task/i }).click()
  await page.getByRole('textbox').fill('Drag Me Task')
  await page.keyboard.press('Enter')

  // Confirm the task card is in Todo
  await expect(todoColumn.getByText('Drag Me Task')).toBeVisible()

  // ─── Act — drag the card from Todo to Done ─────────────────────────────────

  const taskCard = todoColumn.getByText('Drag Me Task')
  const doneColumn = page.locator('.w-72', { hasText: 'Done' }).first()

  await taskCard.dragTo(doneColumn)

  // ─── Assert ────────────────────────────────────────────────────────────────

  // Card appears in Done column
  await expect(doneColumn.getByText('Drag Me Task')).toBeVisible()

  // Card is absent from Todo column
  await expect(todoColumn.getByText('Drag Me Task')).not.toBeVisible()
})
