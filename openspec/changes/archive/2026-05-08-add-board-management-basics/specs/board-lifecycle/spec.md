## ADDED Requirements

### Requirement: Empty-home state shown after last board is deleted
The system SHALL display the empty-home state (`EmptyHomeState`) when `activeBoardId` is null following deletion of all boards. The empty-home state SHALL include a "Create Board" CTA so the user can start fresh.

#### Scenario: Empty state after deleting last board
- **WHEN** the user deletes the only remaining board
- **THEN** the main content area shows the "No boards yet" empty-home state with a "Create Board" button

#### Scenario: Create board from empty state after deletion
- **WHEN** the user clicks "Create Board" in the empty-home state
- **THEN** the Create Board modal opens and a new board can be created
