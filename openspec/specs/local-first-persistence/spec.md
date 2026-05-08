# local-first-persistence Specification

## Purpose
TBD - created by archiving change flowboard-mvp-foundation. Update Purpose after archive.
## Requirements
### Requirement: Application state persists to localStorage on every mutation
The system SHALL write the complete application state — all boards, columns, tasks, and their ordering — to browser `localStorage` after every state mutation (create, update, delete, reorder, move). The storage key SHALL be `flowboard_state`. The stored value SHALL be a serialised JSON object.

#### Scenario: State written after task creation
- **WHEN** the user creates a new task
- **THEN** `localStorage.getItem('flowboard_state')` SHALL reflect the new task within the same browser session immediately after creation

#### Scenario: State written after board creation
- **WHEN** the user creates a new board
- **THEN** `localStorage.getItem('flowboard_state')` SHALL contain the new board and its three default columns

#### Scenario: State written after task movement
- **WHEN** the user moves a task to a different column and saves
- **THEN** `localStorage.getItem('flowboard_state')` SHALL reflect the task's updated `columnId` and recalculated positions

### Requirement: Application restores full state from localStorage on load
On application start the system SHALL read `localStorage.getItem('flowboard_state')` and restore all boards, columns, tasks, and positions. The board list and last-active board view SHALL reflect the restored data. Restoration SHALL complete before the first render is shown to the user.

#### Scenario: Data survives page refresh
- **WHEN** the user refreshes the browser after creating boards and tasks
- **THEN** all boards, columns, and tasks SHALL be present in the same order as before the refresh

#### Scenario: Active board view restored
- **WHEN** the user is viewing a board, refreshes, and the app reloads
- **THEN** the same board view SHALL be shown with all tasks in their correct columns and positions

### Requirement: Application displays empty state on first load with no stored data
When `localStorage` contains no `flowboard_state` key (first load or cleared storage), the system SHALL initialise with zero boards and SHALL display the board list empty state.

#### Scenario: First-load empty state
- **WHEN** no `flowboard_state` key exists in localStorage
- **THEN** the application SHALL render the board list with the "No boards yet" empty state and the "Create Board" call-to-action

#### Scenario: Cleared storage treated as first load
- **WHEN** localStorage is cleared and the page is reloaded
- **THEN** the application SHALL behave identically to a first load with no data

### Requirement: Storage schema is versioned
The persisted JSON object SHALL include a `version` field set to `"1"` in this MVP. The application SHALL validate the version field on load. If the version is missing or unrecognised, the application SHALL discard the stored data and initialise to the empty state, then write a fresh versioned object.

#### Scenario: Valid version accepted
- **WHEN** localStorage contains a `flowboard_state` object with `"version": "1"`
- **THEN** the application SHALL restore the state normally

#### Scenario: Missing or unknown version discarded
- **WHEN** localStorage contains a `flowboard_state` object without a `version` field or with an unrecognised version value
- **THEN** the application SHALL discard the stored data, initialise to empty state, and write a new `flowboard_state` object with `"version": "1"`

