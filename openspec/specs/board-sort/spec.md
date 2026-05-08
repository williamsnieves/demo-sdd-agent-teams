# board-sort Specification

## Purpose
TBD - created by archiving change add-filter-sort-and-board-views. Update Purpose after archive.
## Requirements
### Requirement: User can sort tasks within columns by sort mode
The system SHALL support three sort modes for task ordering within each column: `position` (default), `priority`, and `due-date`. The active sort mode SHALL be stored in `useUIStore`. Stored task `position` values SHALL NOT be mutated by changing sort mode. The sort mode SHALL reset to `position` when the active board changes.

#### Scenario: Default sort mode is position
- **WHEN** no sort mode has been explicitly selected
- **THEN** tasks render in ascending `position` order within each column (existing default behaviour)

#### Scenario: Priority sort orders tasks high to low
- **WHEN** the sort mode is set to `priority`
- **THEN** tasks within each column are ordered: high priority first, then medium, then low; tasks with equal priority retain their relative position order

#### Scenario: Due date sort orders tasks earliest first
- **WHEN** the sort mode is set to `due-date`
- **THEN** tasks within each column are ordered by ascending `dueDate` (earliest date first); tasks with no `dueDate` appear at the bottom; tasks with equal or absent due dates retain their relative position order

#### Scenario: Sort menu opens on click
- **WHEN** the user clicks the Sort button in the board header
- **THEN** a sort menu appears below the button with three selectable options: Position (default), Priority, Due Date

#### Scenario: Active sort mode highlighted in menu
- **WHEN** the sort menu is open
- **THEN** the currently active sort mode option is visually highlighted

#### Scenario: Sort active indicator shown on button
- **WHEN** the active sort mode is not `position`
- **THEN** the Sort button SHALL display a visual active indicator

#### Scenario: Board switch resets sort mode
- **WHEN** the user switches to a different board
- **THEN** the sort mode resets to `position`

