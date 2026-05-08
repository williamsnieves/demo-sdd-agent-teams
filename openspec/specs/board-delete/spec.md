# board-delete Specification

## Purpose
TBD - created by archiving change add-board-management-basics. Update Purpose after archive.
## Requirements
### Requirement: User can delete a board with confirmation
The system SHALL allow the user to delete a board from the board header via a Delete button. Before deletion, a confirmation dialog SHALL be displayed warning that all tasks will be permanently removed. The user SHALL confirm or cancel. On confirmation, the board, all its columns, and all its tasks are removed from the store and persisted state.

#### Scenario: Open delete confirmation dialog
- **WHEN** the user clicks the Delete Board button in the board header
- **THEN** a confirmation modal appears with the board name, a warning message, and Confirm and Cancel buttons

#### Scenario: Cancel deletion
- **WHEN** the user clicks Cancel in the confirmation dialog
- **THEN** the dialog closes and no state changes are made

#### Scenario: Confirm deletion — boards remain
- **WHEN** the user clicks Confirm in the confirmation dialog and at least one other board exists
- **THEN** the board, its columns, and all its tasks are removed; the first remaining board becomes active and its view is displayed

#### Scenario: Confirm deletion — last board
- **WHEN** the user confirms deletion of the only remaining board
- **THEN** the board, its columns, and all its tasks are removed; `activeBoardId` becomes null and the empty-home state is displayed

#### Scenario: Deleted board absent after refresh
- **WHEN** the user deletes a board and refreshes the page
- **THEN** the deleted board does not appear; persisted state reflects the post-delete state

