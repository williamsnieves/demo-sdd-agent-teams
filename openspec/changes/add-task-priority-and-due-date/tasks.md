## 1. Domain Types

- [ ] 1.1 Add `Priority` type union (`'low' | 'medium' | 'high'`) to `src/types/index.ts`
- [ ] 1.2 Add `PRIORITY_STYLES` mapping (`low → green`, `medium → yellow`, `high → red` Tailwind classes) to `src/types/index.ts`
- [ ] 1.3 Add `priority: Priority` (required, default `'medium'`) and `dueDate?: string` (optional ISO date) fields to the `Task` interface in `src/types/index.ts`

## 2. Store Actions

- [ ] 2.1 Update `createTask(columnId, title, priority?: Priority, dueDate?: string)` in `src/store/useBoardStore.ts`: validate priority (default `'medium'` if missing/invalid); validate dueDate (set `undefined` if invalid); include both in the new Task object
- [ ] 2.2 Update `updateTask` partial pick to include `priority` and `dueDate`: `Partial<Pick<Task, 'title' | 'description' | 'priority' | 'dueDate'>>`
- [ ] 2.3 Update `onRehydrateStorage` handler to default `priority` to `'medium'` and `dueDate` to `undefined` for any task missing these fields

## 3. TaskCard — Priority Badge & Due Date Label

- [ ] 3.1 Add a colour-coded priority badge to `src/components/task/TaskCard.tsx` using `PRIORITY_STYLES[task.priority]` Tailwind classes; display the priority label text (e.g. "high")
- [ ] 3.2 Add a due date label below the title in `TaskCard` rendered only when `task.dueDate` is set; display as a readable date string

## 4. Quick-Add — Priority & Due Date Inputs

- [ ] 4.1 Add a compact priority toggle (3 buttons: Low / Medium / High) to the quick-add inline form in `src/components/task/AddTaskButton.tsx`; pre-select Medium; manage selected priority in local state
- [ ] 4.2 Add an optional `<input type="date">` below the title input in the quick-add form; manage value in local state
- [ ] 4.3 Pass `priority` and `dueDate` from local state to `createTask` on submit; reset both fields after successful submission

## 5. Task Detail Panel — Priority & Due Date Fields

- [ ] 5.1 Add a Priority `<select>` dropdown (options: Low / Medium / High) to `src/components/task/TaskDetailPanel.tsx`; pre-fill with `task.priority`; manage in local draft state
- [ ] 5.2 Add a Due Date `<input type="date">` to the panel; pre-fill with `task.dueDate ?? ''`; manage in local draft state
- [ ] 5.3 Include `priority` and `dueDate` from draft state in the `updateTask` call on Save Changes
- [ ] 5.4 Clearing the due date field sets `dueDate` to `undefined` in the update payload

## 6. Tests

- [ ] 6.1 Write Vitest unit tests for `createTask` store action: default priority `'medium'`; explicit `'high'`; invalid priority defaults to `'medium'`; valid dueDate stored; invalid dueDate stored as `undefined`
- [ ] 6.2 Write Vitest unit tests for `updateTask` store action: update priority; update dueDate; clear dueDate to `undefined`
- [ ] 6.3 Write Vitest unit tests for `onRehydrateStorage` legacy task defaulting: task missing `priority` → `'medium'`; task missing `dueDate` → `undefined`
- [ ] 6.4 Write Vitest tests for `TaskCard`: priority badge renders with correct colour class; due date label renders when set; no due date label when `dueDate` is undefined
- [ ] 6.5 Write Vitest tests for `AddTaskButton` quick-add: submitting with High priority calls `createTask` with `'high'`; submitting with due date passes correct string; submitting without changing priority defaults to `'medium'`
- [ ] 6.6 Write Vitest tests for `TaskDetailPanel`: priority dropdown pre-filled with task priority; Save Changes calls `updateTask` with updated priority and dueDate; clearing due date passes `undefined`

## 7. Acceptance Validation

- [ ] 7.1 Run full Vitest suite (`npm run test -- --run`) and confirm no regressions
- [ ] 7.2 Run `openspec validate add-task-priority-and-due-date --json` and confirm `valid: true, issues: []`
