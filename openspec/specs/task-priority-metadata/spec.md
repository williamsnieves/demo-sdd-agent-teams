# task-priority-metadata Specification

## Purpose
TBD - created by archiving change add-task-priority-and-due-date. Update Purpose after archive.
## Requirements
### Requirement: Task has a priority field
The `Task` entity SHALL include a `priority` field of type `'low' | 'medium' | 'high'`. The default value on creation SHALL be `'medium'`. The priority value SHALL be validated at the store boundary — invalid values SHALL be ignored and the default applied.

#### Scenario: Create task with default priority
- **WHEN** a task is created without specifying priority
- **THEN** the task's `priority` is set to `'medium'`

#### Scenario: Create task with explicit high priority
- **WHEN** a task is created with `priority: 'high'`
- **THEN** the task's `priority` is stored as `'high'`

#### Scenario: Invalid priority value rejected
- **WHEN** `createTask` or `updateTask` is called with an invalid priority string (e.g. `'urgent'`)
- **THEN** the priority field retains its current or default value and no error is thrown

### Requirement: Task has an optional due date field
The `Task` entity SHALL include an optional `dueDate` field stored as an ISO 8601 date string (e.g. `"2026-05-15"`). When not set, `dueDate` SHALL be `undefined`. The store SHALL validate that non-empty `dueDate` values are valid calendar dates before saving.

#### Scenario: Create task without due date
- **WHEN** a task is created without a due date
- **THEN** the task's `dueDate` is `undefined`

#### Scenario: Create task with valid due date
- **WHEN** a task is created with `dueDate: "2026-06-01"`
- **THEN** the task's `dueDate` is stored as `"2026-06-01"`

#### Scenario: Invalid due date rejected
- **WHEN** `createTask` or `updateTask` is called with an invalid date string (e.g. `"not-a-date"`)
- **THEN** the `dueDate` field is set to `undefined` and no error is thrown

### Requirement: TaskCard displays priority badge and due date
The `TaskCard` component SHALL render a colour-coded priority badge and, when set, a due date label. Priority badge colours: low = green, medium = yellow, high = red. The due date SHALL be displayed as a human-readable date string below the task title.

#### Scenario: TaskCard shows priority badge
- **WHEN** a TaskCard is rendered for a task with `priority: 'high'`
- **THEN** a red-styled badge labelled "high" (or equivalent) is visible on the card

#### Scenario: TaskCard shows due date
- **WHEN** a TaskCard is rendered for a task with `dueDate: "2026-06-01"`
- **THEN** the due date is visible on the card

#### Scenario: TaskCard shows no due date label when unset
- **WHEN** a TaskCard is rendered for a task with no `dueDate`
- **THEN** no due date label is displayed

### Requirement: Priority and due date persisted and restored
Both `priority` and `dueDate` SHALL be persisted to `localStorage` via the existing Zustand persist middleware. On page reload, both fields SHALL be restored to their saved values. Existing tasks in storage that lack these fields SHALL default to `priority: 'medium'` and `dueDate: undefined`.

#### Scenario: Priority and due date survive page reload
- **WHEN** a task with `priority: 'high'` and `dueDate: "2026-06-01"` is saved and the page is refreshed
- **THEN** the task retains `priority: 'high'` and `dueDate: "2026-06-01"` after rehydration

#### Scenario: Legacy tasks default gracefully
- **WHEN** a task stored without `priority` or `dueDate` is rehydrated
- **THEN** the task defaults to `priority: 'medium'` and `dueDate: undefined` without errors

