# board-lifecycle Specification

## Purpose
TBD - created by archiving change flowboard-mvp-foundation. Update Purpose after archive.
## Requirements
### Requirement: User can create a named board
The system SHALL allow the user to create a new board via a modal dialog. The modal SHALL include a required **Board Name** text input, an optional **Description** textarea, and a **Board Style** color selector with at least five color options. The primary action button SHALL be labeled "Create Board". A "Cancel" action SHALL close the modal without saving. The board name input SHALL be focused automatically when the modal opens. The modal SHALL be styled with Tailwind CSS utility classes.

#### Scenario: Successful board creation
- **WHEN** the user enters a valid board name and clicks "Create Board"
- **THEN** the modal closes, the new board appears in the board list, and the user is navigated to the newly created board view

#### Scenario: Board creation with style selection
- **WHEN** the user selects a color swatch before clicking "Create Board"
- **THEN** the new board is associated with the selected color and the board list reflects that color as a visual accent

#### Scenario: Board creation with empty name
- **WHEN** the user clicks "Create Board" with an empty Board Name field
- **THEN** the system SHALL display an inline validation error beneath the input and SHALL NOT close the modal or create the board

#### Scenario: Cancel board creation
- **WHEN** the user clicks "Cancel"
- **THEN** the modal closes and no board is created

### Requirement: User can view a list of existing boards
The system SHALL display a board list screen as the application home. Each board in the list SHALL show the board name and its associated style color as a visual indicator. The board list SHALL be rendered in the left sidebar navigation panel styled with Tailwind CSS.

#### Scenario: Board list with existing boards
- **WHEN** one or more boards exist in storage
- **THEN** each board SHALL appear as a navigable item in the left sidebar under "Projects"

#### Scenario: Board list empty state
- **WHEN** no boards exist in storage
- **THEN** the main content area SHALL display a "No boards yet" empty state message and a prominent "Create Board" call-to-action button

### Requirement: User can open a selected board
The system SHALL allow the user to open any board by clicking its entry in the board list. Opening a board SHALL navigate to the board view displaying the board's columns and tasks.

#### Scenario: Opening a board from the list
- **WHEN** the user clicks a board name in the left sidebar
- **THEN** the board view SHALL load showing the board's title, columns (Todo / Doing / Done), and all tasks in their correct column and position

#### Scenario: Active board indicated in sidebar
- **WHEN** a board is open
- **THEN** its sidebar entry SHALL be visually highlighted (active state) using a Tailwind accent class

### Requirement: New board initialises with default columns
The system SHALL automatically create three columns — **Todo**, **Doing**, and **Done** — in that fixed order whenever a new board is created. Column names SHALL be locked (non-editable) in this MVP. Column positions SHALL be fixed at 0, 1, and 2 respectively.

#### Scenario: Default columns present after board creation
- **WHEN** the user creates a new board
- **THEN** the board view SHALL immediately show three columns labeled "Todo", "Doing", and "Done" in left-to-right order with no tasks

#### Scenario: Columns persist across sessions
- **WHEN** the user refreshes the page after creating a board
- **THEN** the three default columns SHALL still be present and correctly ordered

### Requirement: Empty-home state shown after last board is deleted
The system SHALL display the empty-home state (`EmptyHomeState`) when `activeBoardId` is null following deletion of all boards. The empty-home state SHALL include a "Create Board" CTA so the user can start fresh.

#### Scenario: Empty state after deleting last board
- **WHEN** the user deletes the only remaining board
- **THEN** the main content area shows the "No boards yet" empty-home state with a "Create Board" button

#### Scenario: Create board from empty state after deletion
- **WHEN** the user clicks "Create Board" in the empty-home state
- **THEN** the Create Board modal opens and a new board can be created

