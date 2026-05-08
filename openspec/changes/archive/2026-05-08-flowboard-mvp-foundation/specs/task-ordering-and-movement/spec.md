## ADDED Requirements

### Requirement: Tasks display in defined position order within a column
Each column SHALL render its tasks in ascending `position` order (0 = top). Position values SHALL be non-negative integers assigned sequentially. Two tasks in the same column SHALL NOT share the same position value.

#### Scenario: Tasks render top-to-bottom by position
- **WHEN** a column contains multiple tasks
- **THEN** the task with the lowest position value SHALL appear at the top and the task with the highest position value SHALL appear at the bottom

#### Scenario: Position is sequential with no gaps
- **WHEN** any task in a column is created, deleted, or moved
- **THEN** the remaining tasks SHALL be renumbered sequentially starting from 0 with no gaps

### Requirement: Column header displays task count
The system SHALL display the number of tasks currently in each column next to the column name in the column header. The count SHALL update immediately after any task creation, deletion, or movement.

#### Scenario: Task count reflects current tasks
- **WHEN** a column contains N tasks
- **THEN** the column header SHALL display the numeral N adjacent to the column name

#### Scenario: Count updates after task movement
- **WHEN** a task is moved from Column A to Column B
- **THEN** Column A's count SHALL decrement by 1 and Column B's count SHALL increment by 1

### Requirement: User can move a task between columns via the Status dropdown
The system SHALL allow the user to move a task to a different column by selecting a new value from the **Status** dropdown inside the task detail panel. The dropdown options SHALL correspond to the board's column names (Todo / Doing / Done). The current column SHALL be pre-selected. On save, the task SHALL move to the bottom of the target column and SHALL receive the next available position value in that column.

#### Scenario: Status dropdown shows all columns
- **WHEN** the task detail panel is open
- **THEN** the Status dropdown SHALL list all three columns: Todo, Doing, Done — with the task's current column pre-selected

#### Scenario: Task moves to target column on save
- **WHEN** the user selects a different column in the Status dropdown and clicks "Save Changes"
- **THEN** the task SHALL disappear from its original column and appear at the bottom of the selected column, and the column task counts SHALL update accordingly

#### Scenario: Selecting the current column has no movement effect
- **WHEN** the user opens the Status dropdown, re-selects the already-active column, and saves
- **THEN** the task SHALL remain in its column at its original position

### Requirement: User can reorder tasks within a column
The system SHALL provide a mechanism to change a task's position within its column. In this MVP the mechanism SHALL be up/down reorder controls (arrows or drag handle will be added in a later change). Selecting "move up" SHALL swap the task with the task immediately above it. Selecting "move down" SHALL swap the task with the task immediately below it. Positions SHALL be renumbered sequentially after each swap.

#### Scenario: Move task up within column
- **WHEN** the user triggers "move up" on a task that is not already at the top
- **THEN** the task SHALL swap positions with the task immediately above it and both tasks SHALL render in their new order

#### Scenario: Move up has no effect at top position
- **WHEN** the user triggers "move up" on the top-most task in a column
- **THEN** the task SHALL remain at position 0 and no reorder occurs

#### Scenario: Move task down within column
- **WHEN** the user triggers "move down" on a task that is not already at the bottom
- **THEN** the task SHALL swap positions with the task immediately below it and both tasks SHALL render in their new order

#### Scenario: Move down has no effect at bottom position
- **WHEN** the user triggers "move down" on the bottom-most task in a column
- **THEN** the task SHALL remain at its current position and no reorder occurs

### Requirement: Column displays empty state when it contains no tasks
A column with no tasks SHALL display a visual empty state. The empty state SHALL include the "+ Add Task" affordance as the sole content within the column body.

#### Scenario: Empty column shows add task affordance
- **WHEN** a column contains zero tasks
- **THEN** the column body SHALL show an "+ Add Task" button or dashed-border placeholder styled with Tailwind CSS
