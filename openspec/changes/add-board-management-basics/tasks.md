## 1. Store Actions

- [ ] 1.1 Add `renameBoard(boardId: string, name: string)` action to `src/store/useBoardStore.ts`: validate non-empty name, update the matching board's `name` field in state
- [ ] 1.2 Add `deleteBoard(boardId: string)` action: remove the board from `boards`, filter out all columns where `columnId === boardId`, filter out all tasks where `boardId === boardId`, set `activeBoardId` to `state.boards[0]?.id ?? null` from the remaining boards

## 2. BoardHeader — Inline Rename

- [ ] 2.1 Add local `isEditing` and `draftName` state to `src/components/board/BoardHeader.tsx`
- [ ] 2.2 Add a pencil/edit icon button next to the board title that sets `isEditing = true` and initialises `draftName` to the current board name
- [ ] 2.3 When `isEditing` is true, render a text `<input>` (auto-focused) in place of the title text, pre-filled with `draftName`
- [ ] 2.4 On Enter key: validate non-empty; if valid call `renameBoard(boardId, draftName)` and set `isEditing = false`; if empty show inline error "Board name is required"
- [ ] 2.5 On Escape key: set `isEditing = false` without saving
- [ ] 2.6 On blur: same logic as Enter (validate, save or show error)

## 3. Delete Board Modal

- [ ] 3.1 Create `src/components/modals/DeleteBoardModal.tsx` as a portal overlay (`fixed inset-0 bg-black/50 flex items-center justify-center z-50`)
- [ ] 3.2 Modal card displays: board name, warning text "This will permanently delete all tasks and cannot be undone.", a "Delete Board" danger button (`bg-red-600 text-white`) and a "Cancel" button
- [ ] 3.3 "Cancel" closes the modal with no state change
- [ ] 3.4 "Delete Board" calls `deleteBoard(boardId)` and closes the modal
- [ ] 3.5 Add a "Delete Board" trigger button to `BoardHeader` that opens `DeleteBoardModal`

## 4. Post-Delete Navigation

- [ ] 4.1 Verify `MainContent` renders `EmptyHomeState` when `activeBoardId` becomes null after deletion (no code change needed if wiring from task 11.2 is correct; add a test if missing)

## 5. Tests

- [ ] 5.1 Write Vitest unit test for `renameBoard` store action: valid rename updates name; empty name is rejected (no state change)
- [ ] 5.2 Write Vitest unit test for `deleteBoard` store action: board + columns + tasks removed; `activeBoardId` updated to next board or null
- [ ] 5.3 Write Vitest test for `BoardHeader` rename flow: edit icon click shows input; Enter saves; Escape cancels; empty name shows error
- [ ] 5.4 Write Vitest test for `DeleteBoardModal`: Cancel closes without calling `deleteBoard`; Confirm calls `deleteBoard` with correct boardId
- [ ] 5.5 Write Vitest test for post-delete empty state: after deleting last board `activeBoardId` is null and `EmptyHomeState` renders

## 6. Acceptance Validation

- [ ] 6.1 Run full Vitest suite (`npm run test -- --run`) and confirm no regressions
- [ ] 6.2 Run `openspec validate add-board-management-basics --json` and confirm `valid: true, issues: []`
