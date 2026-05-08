# task-ordering-and-movement Specification

## Purpose
TBD - created by archiving change flowboard-mvp-foundation. Update Purpose after archive.
## Requirements
### Requirement: Tasks display in defined position order within a column
Each column SHALL render its tasks in ascending `position` order (0 = top) **when the active sort mode is `position`**. When the active sort mode is `priority` or `due-date`, tasks SHALL render in the sort-defined order instead. Position values SHALL remain non-negative integers assigned sequentially and SHALL NOT be mutated by a sort mode change. Two tasks in the same column SHALL NOT share the same position value.

#### Scenario: Tasks render top-to-bottom by position when sort mode is position
- **WHEN** the active sort mode is `position` and a column contains multiple tasks
- **THEN** the task with the lowest position value SHALL appear at the top and the task with the highest position value SHALL appear at the bottom

#### Scenario: Tasks render in sort order when sort mode is not position
- **WHEN** the active sort mode is `priority` or `due-date`
- **THEN** tasks within each column render in the sort-defined order, not by stored position values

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

### Requirement: Task movement between columns
The system SHALL support two interaction paths for moving a task from one column to another:
1. **Primary (DnD)**: The user drags the TaskCard and drops it onto a target column — the task moves to the bottom of that column.
2. **Secondary (dropdown)**: The user selects a different column from the Status dropdown in TaskDetailPanel and saves — the task moves to the bottom of that column.

Both paths SHALL call `moveTask(taskId, targetColumnId)` and produce identical state outcomes.

#### Scenario: Move task via drag-and-drop (primary path)
- **WHEN** the user drags a TaskCard from its current column and drops it on a different column
- **THEN** the task appears at the bottom of the target column and is removed from the source column

#### Scenario: Move task via Status dropdown (secondary path)
- **WHEN** the user changes the Status dropdown in TaskDetailPanel to a different column and clicks Save Changes
- **THEN** the task appears at the bottom of the target column and is removed from the source column

#### Scenario: Source column renumbers after move
- **WHEN** a task is moved out of a column (by either path)
- **THEN** remaining tasks in the source column are renumbered sequentially starting from 0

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

