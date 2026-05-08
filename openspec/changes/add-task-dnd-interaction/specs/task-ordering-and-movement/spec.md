## MODIFIED Requirements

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
