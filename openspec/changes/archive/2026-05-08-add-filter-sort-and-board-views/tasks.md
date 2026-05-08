## 1. UI Store — Filter, Sort, and View State

- [ ] 1.1 Add `filterPriorities: Set<Priority>` (default empty set) and `filterText: string` (default `''`) to `useUIStore`; add `setFilterPriorities`, `setFilterText`, and `clearFilters` actions
- [ ] 1.2 Add `sortMode: 'position' | 'priority' | 'due-date'` (default `'position'`) to `useUIStore`; add `setSortMode` action
- [ ] 1.3 Add `viewMode: 'kanban' | 'list'` (default `'kanban'`) to `useUIStore`; add `setViewMode` action
- [ ] 1.4 Add `resetBoardUIState` action to `useUIStore` that resets `filterPriorities`, `filterText`, `sortMode`, and `viewMode` to their defaults; call it from `BoardView` when `activeBoardId` changes

## 2. TaskList — Filter and Sort Logic

- [ ] 2.1 Update `TaskList.tsx` to read `filterPriorities`, `filterText`, and `sortMode` from `useUIStore`; apply priority filter (if any priorities selected, hide non-matching tasks), then text filter (case-insensitive substring on title), then sort comparator before rendering tasks
- [ ] 2.2 Implement priority sort comparator: `high → medium → low`; tasks with equal priority retain relative position order
- [ ] 2.3 Implement due-date sort comparator: ascending `dueDate` (earliest first); tasks with no `dueDate` sort to bottom; tasks with equal or absent dates retain relative position order

## 3. FilterPanel Component

- [ ] 3.1 Create `src/components/board/FilterPanel.tsx`: three priority checkboxes (Low / Medium / High) bound to `filterPriorities`; text input bound to `filterText`; "Clear filters" button calling `clearFilters`; close on outside click
- [ ] 3.2 Wire the Filter button in `BoardHeader.tsx` to toggle `FilterPanel` visibility (local `isOpen` state); show visual active indicator on Filter button when any filter is active (`filterPriorities.size > 0 || filterText !== ''`)

## 4. SortMenu Component

- [ ] 4.1 Create `src/components/board/SortMenu.tsx`: three options — Position (default), Priority, Due Date — each calls `setSortMode` on click; active option visually highlighted; close on outside click
- [ ] 4.2 Wire the Sort button in `BoardHeader.tsx` to toggle `SortMenu` visibility; show visual active indicator on Sort button when `sortMode !== 'position'`

## 5. ListView Component

- [ ] 5.1 Create `src/components/board/ListView.tsx`: renders three column sections (Todo / Doing / Done) in fixed order; each section has a column heading and the filtered+sorted tasks beneath it using a row layout (title, priority badge, due date); clicking a task row calls `openPanel(task.id)`; empty sections show a zero/empty state label
- [ ] 5.2 Update `BoardView.tsx` to conditionally render `ListView` when `viewMode === 'list'` and `ColumnList` when `viewMode === 'kanban'`
- [ ] 5.3 Wire the Board View button in `BoardHeader.tsx` to toggle between `'kanban'` and `'list'` via `setViewMode`; update button label/icon to reflect active mode

## 6. Tests

- [ ] 6.1 Write Vitest unit tests for `useUIStore` filter actions: `setFilterPriorities`, `setFilterText`, `clearFilters`; initial state defaults; `resetBoardUIState` resets all four fields
- [ ] 6.2 Write Vitest unit tests for `useUIStore` sort and view actions: `setSortMode` default and changes; `setViewMode` toggle; `resetBoardUIState` coverage
- [ ] 6.3 Write Vitest tests for `TaskList` filter logic: priority filter hides non-matching tasks; text filter hides non-matching titles; combined filter uses AND logic; no filter shows all tasks
- [ ] 6.4 Write Vitest tests for `TaskList` sort logic: position sort (default order); priority sort (high → medium → low); due-date sort (earliest first, undated last)
- [ ] 6.5 Write Vitest tests for `FilterPanel`: renders priority checkboxes and text input; checking a priority calls `setFilterPriorities`; typing in text input calls `setFilterText`; Clear button calls `clearFilters`
- [ ] 6.6 Write Vitest tests for `SortMenu`: renders three sort options; clicking an option calls `setSortMode` with correct value; active option is highlighted
- [ ] 6.7 Write Vitest tests for `ListView`: renders three column section headings; tasks appear under correct column; clicking a task row calls `openPanel`; filtered tasks are hidden; empty column section shows empty state

## 7. Acceptance Validation

- [ ] 7.1 Run `npm run test -- --run` and confirm no regressions; document total test count
- [ ] 7.2 Run `openspec validate add-filter-sort-and-board-views --json` and confirm `valid: true, issues: []`
