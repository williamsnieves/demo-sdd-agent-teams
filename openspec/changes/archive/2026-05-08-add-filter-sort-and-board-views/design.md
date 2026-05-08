## Context

The board header has three stub buttons — Filter, Sort, Board View — that are unstyled affordances with no behaviour. All task rendering is driven by `TaskList.tsx`, which reads tasks from the Zustand store and sorts by `position`. The UI store (`useUIStore.ts`) currently holds only `selectedTaskId`. No filter or sort state exists anywhere in the app.

## Goals / Non-Goals

**Goals:**
- Filter: hide tasks that do not match active priority selection or title text search
- Sort: reorder the task list within each column by priority or due date without mutating stored positions
- Board View: toggle between the existing Kanban layout and a flat List view grouped by column
- All state lives in `useUIStore` (ephemeral — not persisted to localStorage)

**Non-Goals:**
- Server-side or persisted filter/sort preferences
- Filtering across multiple boards simultaneously
- Sorting columns themselves (column order is fixed)
- Saved filter presets or named views
- Drag-and-drop in List view

## Decisions

### Decision 1 — UI state in `useUIStore`, not `useBoardStore`
Filter, sort, and view mode are presentation concerns, not domain state. Storing them in `useUIStore` keeps `useBoardStore` free of display logic and makes it trivial to reset on board switch.

**Alternative considered:** URL query params (e.g. `?sort=priority`). Rejected — adds routing complexity not present in the current stack.

### Decision 2 — Filter and sort applied in `TaskList.tsx` (in-memory, no store mutation)
`TaskList.tsx` reads tasks from the store, then applies filter predicates and sort comparators before rendering. Stored `position` values are never changed.

**Alternative considered:** Derived selector in the store. Rejected — mixes presentation logic into domain store.

### Decision 3 — Filter panel and Sort menu as inline dropdowns, not modals
Both panels render as absolute-positioned dropdowns below their trigger buttons. They are dismissed on outside click. This avoids z-index conflicts with `TaskDetailPanel` (which is a fixed side panel).

### Decision 4 — Priority filter uses a multi-select checkbox group (not radio buttons)
Users may want to see both high and medium tasks simultaneously. Multi-select checkboxes (`'low' | 'medium' | 'high'` set) fit the use case better than a single-select control.

### Decision 5 — Sort mode: `'position' | 'priority' | 'due-date'`
Three modes cover the MVP. `position` is the default (existing behaviour). `priority` sorts high → medium → low. `due-date` sorts ascending with undated tasks at the bottom.

### Decision 6 — List view renders tasks grouped by column in a single `<div>` stack
The List view is a simple flat layout: column heading + task rows beneath it, repeated per column in position order. Each task row shows title, priority badge, and due date. Clicking a task row opens `TaskDetailPanel` (same as Kanban view).

### Decision 7 — Board switch resets filter, sort, and view mode
When the active board changes, filter text, selected priorities, sort mode, and view mode all reset to defaults. This prevents stale filter state confusing users after switching boards.

## Risks / Trade-offs

- **Filter hides tasks silently** — a user may think tasks are missing rather than filtered. Mitigation: show a visible "X tasks hidden" count or highlighted Filter button when a filter is active.
- **In-memory sort diverges from DnD result** — drag-and-drop reorders by stored position; if sort mode is active, the dropped task may appear in a surprising position. Mitigation: document in spec that DnD is disabled in non-position sort modes (out of scope for this change — flag as known limitation).
- **List view column count** — column header still shows the total task count, not the filtered count. This is acceptable for the MVP but may confuse users when a filter is active.
