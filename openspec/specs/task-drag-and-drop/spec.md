# task-drag-and-drop Specification

## Purpose
TBD - created by archiving change add-task-dnd-interaction. Update Purpose after archive.
## Requirements
### Requirement: Task card is draggable
A TaskCard component SHALL be draggable using the native HTML5 `draggable` attribute. When dragging starts, the card's `taskId` SHALL be stored in `dataTransfer` and the card SHALL render at reduced opacity (0.5) to indicate it is being moved.

#### Scenario: Drag starts on a task card
- **WHEN** the user begins dragging a TaskCard
- **THEN** the card renders at reduced opacity and `dataTransfer` contains the task's ID

#### Scenario: Drag ends without a valid drop
- **WHEN** the user releases the card outside any column drop zone
- **THEN** the card returns to its original column and position with no state change

### Requirement: Column is a valid drop zone
A Column component SHALL accept `dragover` and `drop` events. While a dragged card is over the column, the column SHALL display a highlighted drop-zone indicator (blue border or background tint). The highlight SHALL disappear when the drag leaves the column or the drop completes.

#### Scenario: Card dragged over a column
- **WHEN** the user drags a TaskCard over a target column
- **THEN** the column displays a visual drop-zone highlight

#### Scenario: Card dragged away without dropping
- **WHEN** the user moves the dragged card out of the column without releasing
- **THEN** the column highlight is removed

### Requirement: Dropping a card moves it to the target column
When the user drops a dragged TaskCard onto a target column, the system SHALL call `moveTask(taskId, targetColumnId)`. The task SHALL be appended to the bottom of the target column. The source column SHALL renumber its remaining tasks sequentially.

#### Scenario: Drop card onto a different column
- **WHEN** the user drops a TaskCard onto a column different from its current column
- **THEN** the task is moved to the bottom of the target column and removed from the source column

#### Scenario: Drop card onto the same column
- **WHEN** the user drops a TaskCard onto its own column
- **THEN** no state change occurs (no-op)

### Requirement: Invalid drop is silently ignored
If a drag operation ends outside any valid column drop zone (e.g., dropped on the sidebar, header, or empty space), the system SHALL make no state changes and no error is shown.

#### Scenario: Drop outside all columns
- **WHEN** the user releases a dragged card outside any column boundary
- **THEN** the card returns to its original position with no state change and no error message

### Requirement: Keyboard fallback for task reordering remains available
The Up and Down reorder buttons in the TaskDetailPanel SHALL remain functional as a keyboard-accessible alternative to drag-and-drop reordering within a column.

#### Scenario: Keyboard Up reorder
- **WHEN** the user clicks the Up button in TaskDetailPanel for a task not at position 0
- **THEN** the task swaps position with the task above it

#### Scenario: Keyboard Down reorder
- **WHEN** the user clicks the Down button in TaskDetailPanel for a task not at the last position
- **THEN** the task swaps position with the task below it

