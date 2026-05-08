## Why

FlowBoard has no Kanban foundation yet. Users need a working board experience — create boards, manage tasks across columns, and persist state across sessions — before any interaction enhancements (drag-and-drop, priority metadata, quality gates) can be layered on top.

## What Changes

- Introduce the **Board** entity: users can create a named board, view a list of all boards, and open any board.
- Introduce the **Column** entity: every new board auto-creates three locked default columns — **Todo**, **Doing**, **Done** — in fixed order.
- Introduce the **Task** entity: users can create a task (required `title`), edit its `title` and optional `description`, and delete it.
- Task reordering within a column via position (integer, sequential, renumbered on every change).
- Task movement between columns via a "Move to…" column selector on the task card (dropdown in edit modal).
- Click-to-open task modal for editing; no in-place editing.
- Local-first persistence using browser `localStorage`; data survives page refresh/reopen.
- Empty-state UX: board list with no boards shows a "No boards yet" CTA; columns with no tasks show a per-column "Add task" affordance.

## Capabilities

### New Capabilities

- `board-lifecycle`: Create a named board, view the board list, open a board. Includes empty-state UX for zero boards.
- `task-crud`: Create task with required `title`, edit `title` + optional `description` via click-to-modal, delete task. Includes validation for empty `title`.
- `task-ordering-and-movement`: Reorder tasks within a column (integer position, renumbered sequentially). Move tasks between columns via dropdown selector. Includes empty-column state after move.
- `local-first-persistence`: Persist and restore all boards, columns (with default set), tasks, and ordering using browser `localStorage`. Explicit contract for first-load (empty) and refresh (restore) scenarios.

### Modified Capabilities

## Impact

- New application domain layer: `Board`, `Column`, `Task` entities with `id`, positional ordering, and relationships.
- New UI surfaces: board list screen, board view (3-column layout), task card, task edit modal.
- New persistence layer: `localStorage` read/write on every mutation; restore on app load.
- No backend dependencies in this change.
- Subsequent changes (`add-task-dnd-interaction`, `add-board-management-basics`, `add-task-priority-and-due-date`) all build on this foundation.
