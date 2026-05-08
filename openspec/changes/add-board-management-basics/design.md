## Context

The Zustand store currently supports `createBoard`, `setActiveBoard`, and task mutations. There are no store actions for renaming or deleting boards. The `BoardHeader` displays the board name and non-functional action buttons. `DeleteBoardModal` does not exist yet.

This change adds two store actions and the minimal UI surfaces to expose them, while relying on the existing `persist` middleware and `EmptyHomeState` wiring.

## Goals / Non-Goals

**Goals:**
- `renameBoard(boardId, name)` store action: update board name, validate non-empty, persist.
- `deleteBoard(boardId)` store action: remove board + its columns + its tasks; update `activeBoardId` to the next board id or null.
- Inline rename in `BoardHeader`: click the board title (or an edit icon) to reveal an input; pressing Enter or blurring saves; Escape cancels.
- `DeleteBoardModal`: confirmation dialog ("Are you sure? This will delete all tasks.") with Confirm and Cancel buttons.
- Post-delete navigation: if boards remain, auto-select the first remaining board; if none remain, `activeBoardId = null` → `EmptyHomeState` renders.

**Non-Goals:**
- Board reordering in the sidebar.
- Board duplication/copy.
- Column management (add/remove/rename columns).
- Undo for delete.

## Decisions

### Decision 1: Store actions own all cascade logic

`deleteBoard` removes the board, filters out all columns with `boardId`, and filters out all tasks with `boardId`. This keeps cascade logic in one place and avoids stale references.

**Alternative**: cascade via separate `deleteColumn` calls — rejected; more round-trips, same outcome.

### Decision 2: Inline rename in BoardHeader, no separate modal

Rename is a lightweight operation; a modal adds unnecessary friction. The board title becomes an `<input>` on edit-mode toggle (controlled by local `isEditing` state). This matches common Kanban UX patterns (Linear, Trello).

**Alternative**: Modal rename dialog — rejected; overkill for a name field.

### Decision 3: `activeBoardId` fallback on delete

After `deleteBoard`, the store sets `activeBoardId` to `state.boards[0]?.id ?? null` from the remaining boards array. This is deterministic and requires no UI-layer routing logic.

### Decision 4: Confirmation modal before delete

A modal is appropriate here (destructive, irreversible action) unlike rename. `DeleteBoardModal` follows the same portal pattern as `CreateBoardModal`.

## Risks / Trade-offs

- **[Risk] Rename input loses focus on re-render** → Mitigation: `autoFocus` on the input when `isEditing` becomes true; `onBlur` commits the change.
- **[Risk] Delete with many tasks is slow in large boards** → Not a concern for MVP scope (local state, no API).
- **[Risk] Accidental double-click on board title triggers rename** → Mitigation: require a dedicated edit icon click to enter rename mode, not a click on the title text.

## Open Questions

- None blocking MVP.
