## Why

Tasks in FlowBoard currently have only a title and description — there is no way to signal urgency or time constraints. Adding `priority` and `dueDate` fields lets users communicate task importance at a glance and enables basic deadline awareness before more advanced filtering is introduced.

## What Changes

- Add a `priority` enum field (`low | medium | high`) to the `Task` type; default is `medium`.
- Add an optional `dueDate` field (ISO 8601 date string, e.g. `"2026-05-15"`) to the `Task` type.
- Extend the **Create Task** quick-add flow to accept priority (a 3-option selector) and due date (a date input).
- Extend the **Task Detail Panel** to display and edit both fields.
- Validate: priority must be one of the three enum values; due date must be a valid calendar date or empty.
- `TaskCard` displays a priority badge and due date label when set, so users can scan board state without opening the panel.
- Both fields are persisted via the existing `localStorage` / Zustand persist middleware — no schema migration needed (new fields default gracefully for existing stored tasks).
- Out of scope: reminders, notifications, sorting/filtering by priority or due date, backend API.

## Capabilities

### New Capabilities

- `task-priority-metadata`: Add `priority` enum (`low | medium | high`, default `medium`) and optional `dueDate` (ISO date string) to the Task entity. Support create, read, update, and persist for both fields. Validate inputs. Display on TaskCard and in TaskDetailPanel.

### Modified Capabilities

- `task-crud`: Task create and edit flows now include `priority` and `dueDate` fields. Acceptance criteria for create and edit are extended to cover the new fields and their validation rules.

## Impact

- `src/types/index.ts` — add `Priority` type union and `priority` / `dueDate` fields to `Task` interface.
- `src/store/useBoardStore.ts` — update `createTask` to accept `priority` and `dueDate`; update `updateTask` partial pick to include both fields.
- `src/components/task/TaskCard.tsx` — render priority badge (colour-coded) and due date label.
- `src/components/task/AddTaskButton.tsx` / quick-add inline — add priority selector and optional date input.
- `src/components/task/TaskDetailPanel.tsx` — add priority dropdown and due date input to edit form.
- No new dependencies (native `<input type="date">`; Tailwind colour classes for badges).
