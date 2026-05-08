## Why

FlowBoard's MVP foundation supports task movement only through the task detail panel's Status dropdown — there is no direct drag-and-drop interaction. Users expect to physically drag tasks between columns as the primary interaction model for a Kanban board; the dropdown-only approach feels indirect and slow.

## What Changes

- Add drag-and-drop interaction to `TaskCard` components: users can drag a card from any column and drop it onto a target column or between cards in a target column.
- Drag state is visually indicated: the dragged card shows a reduced-opacity ghost; the target drop zone highlights on hover.
- Invalid drop targets (e.g., dropping outside any column) are silently ignored — the card returns to its origin.
- Keyboard fallback movement (Up / Down arrow keys on a focused card) remains available for accessibility, leveraging the existing `reorderTask` store action.
- The existing Status dropdown in `TaskDetailPanel` is retained as a secondary movement method.
- No new persistence changes — `moveTask` and `reorderTask` store actions already handle state updates.

## Capabilities

### New Capabilities

- `task-drag-and-drop`: Drag a task card between columns and between positions within a column using native HTML5 DnD API. Includes drag start state, valid/invalid drop feedback, and deterministic drop-position resolution.

### Modified Capabilities

- `task-ordering-and-movement`: The existing move capability now has a drag-and-drop primary path in addition to the dropdown fallback. Acceptance criteria updated to require DnD as the preferred interaction.

## Impact

- `src/components/task/TaskCard.tsx` — add `draggable`, `onDragStart`, `onDragEnd` handlers.
- `src/components/board/Column.tsx` — add `onDragOver`, `onDragEnter`, `onDragLeave`, `onDrop` handlers; manage drop-zone highlight state.
- `src/components/task/TaskList.tsx` — pass drag context; render drop-position indicators between cards.
- `src/store/useBoardStore.ts` — no new actions; `moveTask` and `reorderTask` are reused.
- No new dependencies — native HTML5 DnD API only (no external library).
- Downstream changes (`add-board-management-basics`, `add-task-priority-and-due-date`) are unaffected.
