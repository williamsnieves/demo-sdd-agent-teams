## ADDED Requirements

### Requirement: Quick-add flow supports priority and due date
The inline quick-add input in `AddTaskButton` SHALL include a compact priority selector (three toggle buttons: Low / Medium / High, pre-selected on Medium) and an optional date picker (`<input type="date">`). On submit, both values SHALL be passed to `createTask`. The priority selector and date input SHALL be visible below the title input when the quick-add form is open.

#### Scenario: Quick-add creates task with selected priority
- **WHEN** the user opens quick-add, selects "High" priority, enters a title, and submits
- **THEN** the task is created with `priority: 'high'`

#### Scenario: Quick-add creates task with due date
- **WHEN** the user opens quick-add, enters a due date, enters a title, and submits
- **THEN** the task is created with the specified `dueDate`

#### Scenario: Quick-add creates task with default priority when none selected
- **WHEN** the user opens quick-add without changing the priority selector and submits
- **THEN** the task is created with `priority: 'medium'`

### Requirement: TaskDetailPanel supports editing priority and due date
The `TaskDetailPanel` SHALL include a Priority dropdown (options: Low, Medium, High) pre-filled with the task's current priority, and a Due Date date input pre-filled with the task's current `dueDate`. Clicking "Save Changes" SHALL persist any updated values via `updateTask`.

#### Scenario: Edit priority in panel
- **WHEN** the user opens the panel, changes Priority to "Low", and clicks Save Changes
- **THEN** the task's `priority` is updated to `'low'`

#### Scenario: Edit due date in panel
- **WHEN** the user opens the panel, sets a due date, and clicks Save Changes
- **THEN** the task's `dueDate` is updated to the selected date string

#### Scenario: Clear due date in panel
- **WHEN** the user opens the panel, clears the due date field, and clicks Save Changes
- **THEN** the task's `dueDate` is set to `undefined`
