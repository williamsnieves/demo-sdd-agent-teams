# board-rename Specification

## Purpose
TBD - created by archiving change add-board-management-basics. Update Purpose after archive.
## Requirements
### Requirement: User can rename an existing board
The system SHALL allow the user to rename a board from the board header. Clicking the edit icon next to the board title SHALL reveal an inline text input pre-filled with the current board name. The new name SHALL be validated as non-empty before saving. The updated name SHALL be persisted immediately via the Zustand store.

#### Scenario: Rename via edit icon
- **WHEN** the user clicks the edit icon in the board header
- **THEN** an inline input appears pre-filled with the current board name and receives focus

#### Scenario: Save renamed board with Enter
- **WHEN** the user types a new non-empty name and presses Enter
- **THEN** the board name is updated in the store, the input closes, and the new name is displayed in the header and sidebar

#### Scenario: Save renamed board on blur
- **WHEN** the user types a new non-empty name and clicks away from the input
- **THEN** the board name is updated in the store and the input closes

#### Scenario: Cancel rename with Escape
- **WHEN** the user presses Escape while the rename input is open
- **THEN** the board name remains unchanged and the input closes

#### Scenario: Rename rejected for empty name
- **WHEN** the user clears the input and presses Enter or blurs
- **THEN** an inline error "Board name is required" is shown and the board name is not updated

