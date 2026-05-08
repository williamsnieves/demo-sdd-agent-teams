# task-crud Specification

## Purpose
TBD - created by archiving change flowboard-mvp-foundation. Update Purpose after archive.
## Requirements
### Requirement: User can create a task with a required title
The system SHALL allow the user to create a new task within any column by clicking an **"+ Add Task"** button located at the bottom of each column. The task SHALL require a non-empty `title` field. On creation the task SHALL be appended to the bottom of the column (highest position value). Task cards SHALL be styled with Tailwind CSS and display the task title.

#### Scenario: Task created in a column
- **WHEN** the user clicks "+ Add Task" in a column and submits a valid title
- **THEN** a new task card SHALL appear at the bottom of that column displaying the title

#### Scenario: Task creation rejected with empty title
- **WHEN** the user attempts to submit a task with an empty title
- **THEN** the system SHALL display a validation error and SHALL NOT create the task

### Requirement: Task card displays task information
Each task card on the board SHALL display the task `title`. The card SHALL be clickable to open the task detail panel. Cards SHALL be styled with Tailwind CSS white/light background, rounded corners, and a subtle shadow.

#### Scenario: Task card shows title
- **WHEN** a task exists in a column
- **THEN** its card SHALL render the task title in legible text within the column

#### Scenario: Clicking a task card opens the detail panel
- **WHEN** the user clicks anywhere on a task card
- **THEN** the task detail panel SHALL slide in from the right side of the viewport

### Requirement: User can view and edit a task via the right-side detail panel
The system SHALL provide a right-side slide panel for task detail and editing. The panel SHALL display the task `title` (editable), an optional `description` field (editable textarea), a **Status** dropdown that reflects the task's current column, and action buttons: **Save Changes**, **Cancel**, and **Delete Task**. The panel SHALL be styled with Tailwind CSS and SHALL overlay the board content without full-page navigation. The panel header SHALL show a task reference identifier (e.g. `FB-<id> • TASK DETAILS`) and a close button.

#### Scenario: Panel opens with current task data
- **WHEN** the task detail panel opens
- **THEN** the title field SHALL be pre-filled with the current task title, the description field with current description (empty if none), and the Status dropdown SHALL reflect the task's current column

#### Scenario: Save changes updates the task
- **WHEN** the user edits the title or description and clicks "Save Changes"
- **THEN** the panel closes, the task card on the board reflects the updated title, and changes are persisted to storage

#### Scenario: Cancel discards changes
- **WHEN** the user clicks "Cancel" or the close button
- **THEN** the panel closes and no changes are saved

#### Scenario: Panel blocks interaction with empty title on save
- **WHEN** the user clears the title field and clicks "Save Changes"
- **THEN** the system SHALL display an inline validation error and SHALL NOT close the panel or save

### Requirement: User can delete a task
The system SHALL allow the user to delete a task from within the task detail panel by clicking a **Delete Task** button. Deletion SHALL be permanent and immediately reflected on the board. After deletion the panel SHALL close and the task SHALL be removed from its column.

#### Scenario: Task deleted from detail panel
- **WHEN** the user clicks "Delete Task" in the task detail panel
- **THEN** the panel closes, the task is removed from the board column, and the remaining tasks retain their relative order

#### Scenario: Column shows empty state after last task deleted
- **WHEN** the last task in a column is deleted
- **THEN** the column SHALL display the "+ Add Task" affordance as the only content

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

