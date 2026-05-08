# board-filter Specification

## Purpose
TBD - created by archiving change add-filter-sort-and-board-views. Update Purpose after archive.
## Requirements
### Requirement: User can filter tasks by priority
The system SHALL provide a multi-select priority filter that hides tasks whose priority does not match any selected value. When no priority is selected the filter is inactive and all tasks are visible. The filter state SHALL be stored in `useUIStore` and SHALL reset when the active board changes.

#### Scenario: Filter panel opens on click
- **WHEN** the user clicks the Filter button in the board header
- **THEN** a filter panel appears below the button containing priority checkboxes (Low, Medium, High) and a text search input

#### Scenario: Selecting priorities hides non-matching tasks
- **WHEN** the user checks one or more priority options in the filter panel
- **THEN** only tasks whose priority matches at least one checked option are visible in their columns; tasks not matching are hidden

#### Scenario: No priority selected shows all tasks
- **WHEN** no priority checkbox is checked
- **THEN** all tasks are visible regardless of their priority value

#### Scenario: Filter active indicator shown on button
- **WHEN** at least one priority filter or a non-empty text filter is active
- **THEN** the Filter button SHALL display a visual active indicator (e.g. highlighted border or dot)

### Requirement: User can filter tasks by title text
The system SHALL provide a text input in the filter panel that hides tasks whose title does not contain the entered string (case-insensitive substring match). An empty input matches all tasks.

#### Scenario: Text filter hides non-matching tasks
- **WHEN** the user types a string in the text filter input
- **THEN** only tasks whose title contains the entered string (case-insensitive) remain visible

#### Scenario: Empty text filter shows all tasks
- **WHEN** the text filter input is empty
- **THEN** all tasks are visible (text filter is inactive)

#### Scenario: Priority and text filters combine with AND logic
- **WHEN** both a priority filter and a text filter are active
- **THEN** only tasks that match BOTH the priority filter AND the text filter are visible

### Requirement: User can clear all active filters
The system SHALL provide a clear affordance that resets all active filters (priority and text) to their default inactive state in a single action.

#### Scenario: Clear filter resets all filters
- **WHEN** the user activates the clear filter affordance while one or more filters are active
- **THEN** all priority checkboxes are unchecked, the text input is cleared, and all tasks become visible again

#### Scenario: Board switch resets filters
- **WHEN** the user switches to a different board
- **THEN** all active filters reset to their default inactive state

