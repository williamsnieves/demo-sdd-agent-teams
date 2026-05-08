## Context

The `flowboard-mvp-foundation` change delivered task movement via a Status dropdown inside the TaskDetailPanel. This works but does not match the primary mental model of Kanban — physically moving cards. This change adds native HTML5 drag-and-drop so users can drag `TaskCard` components between columns and between positions within a column.

The existing `moveTask(taskId, targetColumnId)` and `reorderTask(taskId, direction)` Zustand actions already handle position renumbering correctly. This design reuses them without modification.

## Goals / Non-Goals

**Goals:**
- Drag a TaskCard from any column and drop it onto a target column to move it.
- Drop between two existing cards to insert at a specific position.
- Show visual drag-state feedback: dragging card opacity reduced; valid drop zones highlighted on `dragover`.
- Return card silently to origin on invalid drop (drop outside any column).
- Retain keyboard Up/Down reorder buttons in TaskDetailPanel (existing behavior).
- No new npm dependencies — native HTML5 DnD API only.

**Non-Goals:**
- Drag-to-reorder within the same column via DnD (keyboard buttons remain the reorder path).
- Touch/mobile drag support.
- Animated card transitions.
- Multi-card selection and bulk move.
- Custom drag image / ghost rendering.

## Decisions

### Decision 1: Native HTML5 DnD API over a library (e.g., `@dnd-kit/core`)

**Chosen**: Native `draggable` attribute + `dragstart / dragover / drop` events.

**Rationale**: Zero dependencies added; sufficient for the MVP column-to-column move scenario; deterministic behavior for testing via `dataTransfer` mock.

**Alternative considered**: `@dnd-kit/core` — richer API, better touch support, but adds ~25 KB and setup complexity not justified by MVP scope.

### Decision 2: Store task ID in `dataTransfer` to identify the dragged card

`dragstart` stores `taskId` via `event.dataTransfer.setData('text/plain', taskId)`. `drop` reads it via `event.dataTransfer.getData('text/plain')`. This is the standard HTML5 pattern and keeps components decoupled.

### Decision 3: Drop target is the Column, not individual card gaps

`Column.tsx` is the `onDrop` receiver. The drop position is resolved by inspecting the `event.clientY` against the bounding rects of all TaskCards in the column at drop time. The card is inserted before the first card whose midpoint is below `clientY`, or appended to the bottom if no such card exists.

**Alternative considered**: Making each inter-card gap a separate drop zone — rejected for added DOM complexity.

### Decision 4: `moveTask` for cross-column drops; `reorderTask` not used for DnD reorder within column

Cross-column: call `moveTask(taskId, targetColumnId)` then if target position ≠ bottom, call a new `insertTask(taskId, targetPosition)` helper or reuse sequential `reorderTask` calls.

**Simplification for MVP**: DnD drops always append to the bottom of the target column (calls `moveTask` only). Within-column reorder remains keyboard-only. This is explicitly called out in Non-Goals.

### Decision 5: Drag state tracked in local React state, not Zustand

`isDraggingOver` (boolean, per Column) and `draggingTaskId` (string | null, per TaskCard) are managed with `useState`. These are transient UI states that do not need persistence or cross-component sharing beyond what the DnD events already provide.

## Risks / Trade-offs

- **[Risk] `dataTransfer` not available in jsdom (Vitest)** → Mitigation: Mock `dataTransfer` object in tests; verify handler logic with unit tests rather than browser-level E2E for unit coverage. E2E (Playwright) covers the real DnD flow end-to-end.
- **[Risk] Drop zone highlight flicker on nested DOM** → `dragenter`/`dragleave` fire on child elements. Mitigation: use a counter (`dragDepth`) or check `event.currentTarget.contains(event.relatedTarget)` to suppress spurious `dragleave`.
- **[Risk] DnD breaks on some browsers for non-text elements** → Mitigation: `event.preventDefault()` on `dragover` to allow drop; tested in Chromium only for MVP.

## Open Questions

- None blocking MVP. Post-MVP: evaluate `@dnd-kit` if touch or accessibility requirements expand.
