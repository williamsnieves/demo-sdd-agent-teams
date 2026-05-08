## Why

The board header contains three stub controls — Filter, Sort, and Board View — that render correctly but perform no action. Users cannot narrow tasks by priority, reorder tasks without editing them individually, or switch to an alternative layout. Making these controls functional unlocks the remaining interactive surface of the MVP board.

## What Changes

- **Filter**: The Filter button opens a filter panel that lets the user narrow visible tasks by priority (low / medium / high) and by a text search on task title. Tasks that do not match the active filter are hidden from all columns. A clear affordance resets the filter.
- **Sort**: The Sort button cycles or selects a sort mode for task ordering within each column: default position order, priority order (high → medium → low), or due date order (earliest first, undated tasks last). Sort is applied in-memory and does not mutate stored positions.
- **Board View**: The Board View button toggles between the existing Kanban column layout and a flat List view that renders all tasks on the active board as a single scrollable list grouped by column. No new data is stored — this is a pure display preference.

## Capabilities

### New Capabilities
- `board-filter`: Filter tasks within columns by priority and title text; active filter state stored in UI store; filtered tasks hidden per column; clear filter resets view.
- `board-sort`: Sort tasks within columns by position (default), priority, or due date; sort mode stored in UI store; applied in-memory without mutating stored positions.
- `board-view-toggle`: Toggle between Kanban (column) view and List view; view preference stored in UI store; List view renders all board tasks grouped by column in a single scrollable list.

### Modified Capabilities
- `task-ordering-and-movement`: The existing position-based rendering is now conditional on the active sort mode. When sort mode is not `position`, tasks render in sort order rather than position order. Stored positions are unchanged.

## Impact

- `src/store/useUIStore.ts` — add `filterPriorities`, `filterText`, `sortMode`, `viewMode` state + actions
- `src/components/board/BoardHeader.tsx` — wire Filter, Sort, Board View buttons to UI store actions
- `src/components/board/FilterPanel.tsx` — new component: priority checkboxes + text input
- `src/components/board/SortMenu.tsx` — new component: sort mode selector (position / priority / due date)
- `src/components/board/ListView.tsx` — new component: flat list layout grouped by column
- `src/components/board/BoardView.tsx` — render FilterPanel, SortMenu, or ListView based on UI store state
- `src/components/task/TaskList.tsx` — apply filter and sort before rendering tasks
- No new dependencies required
