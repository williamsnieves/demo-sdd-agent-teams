# board-view-toggle Specification

## Purpose
TBD - created by archiving change add-filter-sort-and-board-views. Update Purpose after archive.
## Requirements
### Requirement: User can toggle between Kanban view and List view
The system SHALL support two board view modes: `kanban` (default) and `list`. The active view mode SHALL be stored in `useUIStore`. The view mode SHALL reset to `kanban` when the active board changes.

#### Scenario: Default view is Kanban
- **WHEN** no view mode has been explicitly selected
- **THEN** the board renders in the existing Kanban column layout (Todo / Doing / Done side by side)

#### Scenario: Board View button toggles to List view
- **WHEN** the user clicks the Board View button while in Kanban view
- **THEN** the board switches to List view and the button reflects the active mode

#### Scenario: Board View button toggles back to Kanban view
- **WHEN** the user clicks the Board View button while in List view
- **THEN** the board switches back to Kanban view

#### Scenario: Board switch resets view to Kanban
- **WHEN** the user switches to a different board
- **THEN** the view mode resets to `kanban`

### Requirement: List view renders all board tasks grouped by column
In List view the system SHALL render a single scrollable list of all tasks on the active board. Tasks SHALL be grouped under their column name as a section heading, in column position order (Todo, Doing, Done). Within each group, tasks SHALL render in the active sort order. Clicking a task in List view SHALL open `TaskDetailPanel` identically to Kanban view. Filter state SHALL apply in List view.

#### Scenario: List view shows column headings and tasks
- **WHEN** the board is in List view
- **THEN** three section headings (Todo, Doing, Done) appear in order, each followed by the tasks belonging to that column

#### Scenario: Empty column section still shows heading
- **WHEN** a column has no tasks (or all tasks are filtered out)
- **THEN** the column section heading is still visible with a zero or empty state indicator beneath it

#### Scenario: Clicking a task in List view opens TaskDetailPanel
- **WHEN** the user clicks a task row in List view
- **THEN** TaskDetailPanel opens for that task, identical to Kanban view behaviour

#### Scenario: Active filter applies in List view
- **WHEN** a filter is active and the board is in List view
- **THEN** only tasks matching the active filter are shown in the list; non-matching tasks are hidden

