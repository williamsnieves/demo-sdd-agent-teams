## Why

The MVP foundation allows board creation but offers no way to rename or delete boards. Users end up with stale or misnamed boards they cannot manage, making the board list grow uncontrolled. Board management basics are required before the app can be considered usable for real work.

## What Changes

- Add **Rename Board**: users can edit the name of an existing board from the board view header.
- Add **Delete Board**: users can delete a board; a confirmation dialog prevents accidental deletion. Deleting the active board navigates back to the empty-home state (or auto-selects the next board if one exists).
- Add **Empty-state UX for zero boards**: `EmptyHomeState` is already implemented; this change wires it correctly for the post-delete scenario where the last board is removed.
- Add **Empty-state UX for zero tasks per column**: columns with no tasks already show `AddTaskButton` only — this change verifies and documents that behaviour under spec coverage.
- Local-first persistence: all board management actions are persisted via the existing Zustand `persist` middleware. No new persistence changes needed.

## Capabilities

### New Capabilities

- `board-rename`: User can rename an existing board inline from the board header. The new name is validated (non-empty). Change is persisted immediately.
- `board-delete`: User can delete a board via a confirmation dialog. All associated columns and tasks are removed. The active board is updated to the next available board or null.

### Modified Capabilities

- `board-lifecycle`: The existing board-lifecycle capability gains two new acceptance scenarios — rename and delete — and updates the empty-state scenario to cover the post-delete case.

## Impact

- `src/store/useBoardStore.ts` — add `renameBoard(boardId, name)` and `deleteBoard(boardId)` actions.
- `src/components/board/BoardHeader.tsx` — add inline rename input (toggle on click/edit icon).
- New `src/components/modals/DeleteBoardModal.tsx` — confirmation dialog for board deletion.
- `src/components/sidebar/BoardNavItem.tsx` — no changes needed (active board switching already handled by store).
- `src/components/layout/MainContent.tsx` — already shows `EmptyHomeState` when `activeBoardId` is null; ensure post-delete navigation is correct.
- No new dependencies.
