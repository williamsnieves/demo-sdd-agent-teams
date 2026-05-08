## 1. Project Setup

- [x] 1.1 Scaffold project with Vite + React + TypeScript (`npm create vite@latest flowboard -- --template react-ts`)
- [x] 1.2 Install Tailwind CSS v3 and configure `tailwind.config.js` and `postcss.config.js`
- [x] 1.3 Add Tailwind directives to `src/index.css` and verify utility classes render
- [x] 1.4 Install Zustand (`npm install zustand`)
- [x] 1.5 Remove Vite boilerplate (default `App.tsx` content, `App.css`, `assets/react.svg`)
- [x] 1.6 Set page title to "FlowBoard" in `index.html`

## 2. Domain Types

- [x] 2.1 Create `src/types/index.ts` and define the `Board` interface (`id`, `name`, `description?`, `color: BoardColor`, `createdAt`)
- [x] 2.2 Define `BoardColor` type union (`'blue' | 'dark' | 'green' | 'red' | 'orange'`) and the `BOARD_COLORS` mapping to Tailwind bg classes
- [x] 2.3 Define the `Column` interface (`id`, `boardId`, `name: 'Todo' | 'Doing' | 'Done'`, `position: 0 | 1 | 2`)
- [x] 2.4 Define the `Task` interface (`id`, `boardId`, `columnId`, `title`, `description?`, `position`, `createdAt`, `updatedAt`)
- [x] 2.5 Define the `AppState` interface (`version: '1'`, `boards`, `columns`, `tasks`, `activeBoardId: string | null`)

## 3. Zustand Store

- [x] 3.1 Create `src/store/useBoardStore.ts` with Zustand store initialised with empty `boards`, `columns`, `tasks`, and `activeBoardId: null`
- [x] 3.2 Implement `createBoard(name, description?, color)` action: generate `crypto.randomUUID()` id, push Board, create 3 default Columns (Todo pos:0, Doing pos:1, Done pos:2), set `activeBoardId`
- [x] 3.3 Implement `setActiveBoard(boardId)` action
- [x] 3.4 Implement `createTask(columnId, title)` action: generate id, set `position` = current task count in that column, push Task
- [x] 3.5 Implement `updateTask(taskId, changes: Partial<Pick<Task, 'title' | 'description'>>)` action: apply changes, update `updatedAt`
- [x] 3.6 Implement `deleteTask(taskId)` action: remove Task, renumber remaining tasks in that column sequentially
- [x] 3.7 Implement `moveTask(taskId, targetColumnId)` action: update `columnId`, renumber source column, append to bottom of target column, renumber target column
- [x] 3.8 Implement `reorderTask(taskId, direction: 'up' | 'down')` action: swap position with adjacent task, no-op at boundary
- [x] 3.9 Write a pure `renumberColumn(tasks, columnId)` helper used by delete/move actions

## 4. localStorage Persistence

- [x] 4.1 Wrap the Zustand store with the `persist` middleware using storage key `flowboard_state`
- [x] 4.2 Add a `version: '1'` field to the persisted state shape
- [x] 4.3 Implement an `onRehydrateStorage` handler that validates `version === '1'`; if invalid or missing, reset to initial empty state and write a fresh `version: '1'` object
- [ ] 4.4 Verify via browser DevTools that `localStorage.getItem('flowboard_state')` is updated after each store mutation (create board, create task, move task)
- [ ] 4.5 Verify that refreshing the page restores all boards, columns, tasks, and `activeBoardId` from localStorage

## 5. App Layout Shell

- [x] 5.1 Create `src/App.tsx` with a full-height flex layout: `<Sidebar>` (fixed width) + `<MainContent>` (flex-1)
- [x] 5.2 Create `src/components/layout/Sidebar.tsx` with Tailwind classes `w-56 min-h-screen bg-white border-r border-gray-200 flex flex-col`
- [x] 5.3 Create `src/components/layout/MainContent.tsx` as the right-side flex-1 container with `overflow-hidden`

## 6. Sidebar

- [x] 6.1 Add FlowBoard logo/wordmark and "HIGH PERFORMANCE" subtitle to the top of `Sidebar` (match screen01 layout, use Tailwind typography classes)
- [x] 6.2 Create `src/components/sidebar/BoardNavList.tsx` that reads `boards` from the store and renders one nav item per board
- [x] 6.3 Create `src/components/sidebar/BoardNavItem.tsx`: displays board name, applies active highlight (`bg-blue-50 text-blue-600 font-medium`) when `board.id === activeBoardId`, calls `setActiveBoard` on click
- [x] 6.4 Add "Projects" section label above `BoardNavList` matching screen01 sidebar structure
- [x] 6.5 Add "+ Create Board" button at the bottom of the sidebar (above footer nav) that opens `CreateBoardModal`
- [x] 6.6 Add footer nav placeholder items (Help, Sign Out, UserAvatar row) styled per screen01 — non-functional in MVP

## 7. Create Board Modal

- [x] 7.1 Create `src/components/modals/CreateBoardModal.tsx` as a portal overlay (`fixed inset-0 bg-black/50 flex items-center justify-center z-50`)
- [x] 7.2 Add modal card with Tailwind `bg-white rounded-2xl shadow-xl p-8 w-[480px]` containing title "Create Board" and subtitle text
- [x] 7.3 Add "Board Name" text input (required, auto-focused on open) with placeholder "e.g. Q4 Marketing Sprint" and Tailwind `border rounded-lg px-4 py-2 w-full`
- [x] 7.4 Add "Description" textarea (optional) with placeholder "What is this board about?"
- [x] 7.5 Add "Board Style" color swatch row: render 5 `BoardColor` options as `w-14 h-14 rounded-xl cursor-pointer` divs; selected swatch shows `ring-2 ring-offset-2 ring-blue-500`
- [x] 7.6 Add "Create Board" primary button (`bg-blue-600 text-white rounded-lg w-full py-3`) and "Cancel" text link
- [x] 7.7 Implement form submission: validate non-empty board name (show inline error if blank), call `createBoard`, close modal
- [x] 7.8 Close modal on "Cancel" click or Escape key press without creating a board
- [x] 7.9 Verify that after creation the sidebar shows the new board as active and the board view opens with 3 empty columns

## 8. Board View

- [x] 8.1 Create `src/components/board/BoardView.tsx` that renders when `activeBoardId` is set; reads the active board and its columns from the store
- [x] 8.2 Create `src/components/board/BoardHeader.tsx` displaying breadcrumb ("Projects > {boardName}"), board title, and non-functional Filter/Sort/Board View buttons (styled per screen01)
- [x] 8.3 Create `src/components/board/ColumnList.tsx` as a horizontal flex container (`flex gap-4 overflow-x-auto p-4`) rendering all 3 columns sorted by `position`
- [x] 8.4 Create `src/components/board/Column.tsx` with Tailwind `bg-gray-100 rounded-xl flex flex-col w-72 min-h-64 p-3`
- [x] 8.5 Create `src/components/board/ColumnHeader.tsx` displaying column `name` and task count badge (`bg-gray-200 rounded-full px-2 text-sm`)

## 9. Task Card & Creation

- [x] 9.1 Create `src/components/task/TaskCard.tsx` displaying `task.title` in a `bg-white rounded-lg shadow-sm p-3 cursor-pointer hover:shadow-md` card; clicking calls `openPanel(task.id)`
- [x] 9.2 Create `src/components/task/TaskList.tsx` that renders tasks for a column sorted ascending by `position`, passing each to `TaskCard`
- [x] 9.3 Create `src/components/task/AddTaskButton.tsx`: renders a dashed-border `+ Add Task` button at the bottom of the column; clicking shows a quick-add input inline
- [x] 9.4 Implement quick-add inline input: `onBlur` or Enter submits the title, calls `createTask(columnId, title)`, clears input; shows inline error if title is empty on submit attempt
- [x] 9.5 Show column empty state (only `AddTaskButton`) when `TaskList` has zero items

## 10. Task Detail Panel

- [x] 10.1 Create `src/components/task/TaskDetailPanel.tsx` as a `fixed inset-y-0 right-0 w-96 bg-white shadow-2xl z-40` panel with Tailwind `transition-transform duration-300` and `translate-x-full` / `translate-x-0` toggle based on whether a task is selected
- [x] 10.2 Add panel header: task reference label (`FB-{id.slice(0,8).toUpperCase()} • TASK DETAILS`), close (×) button that clears selected task
- [x] 10.3 Add "TASK TITLE" section label and editable title input pre-filled with `task.title`; apply `border-b-2 border-blue-500 focus:outline-none w-full text-xl font-semibold` styling
- [x] 10.4 Add "STATUS" dropdown pre-selected to the task's current column name; options: Todo, Doing, Done
- [x] 10.5 Add "DESCRIPTION" section label and textarea pre-filled with `task.description`
- [x] 10.6 Add Up / Down reorder buttons (arrow icons) in the panel to call `reorderTask`; disable Up at position 0, disable Down at last position
- [x] 10.7 Add action row at panel bottom: "Delete Task" button (red, left-aligned), "Cancel" and "Save Changes" buttons (right-aligned)
- [x] 10.8 Implement "Save Changes": validate non-empty title (show inline error if blank), call `updateTask` with title/description changes, call `moveTask` if Status dropdown changed column, close panel
- [x] 10.9 Implement "Cancel": close panel without saving any changes
- [x] 10.10 Implement "Delete Task": call `deleteTask(taskId)`, close panel
- [x] 10.11 Add a backdrop `div` (`fixed inset-0 bg-transparent z-30`) behind the panel that closes it on click

## 11. Empty States

- [ ] 11.1 Create `src/components/layout/EmptyHomeState.tsx`: shown when `boards.length === 0`; display "No boards yet" heading, subtitle, and a "Create Board" CTA button that opens `CreateBoardModal`
- [ ] 11.2 Wire `MainContent` to show `EmptyHomeState` when no boards exist, or `BoardView` when `activeBoardId` is set

## 12. Validation

- [ ] 12.1 Verify board name validation: submitting Create Board with empty name shows inline error, does not close modal or create board
- [ ] 12.2 Verify task title validation in quick-add: submitting empty title shows error, does not create task
- [ ] 12.3 Verify task title validation in panel: clicking "Save Changes" with cleared title shows inline error, does not save or close panel

## 13. Persistence Acceptance Tests (manual)

- [ ] 13.1 Create a board, add tasks to multiple columns, refresh page — all data appears unchanged
- [ ] 13.2 Move a task to a different column, refresh — task is in the moved column with correct position
- [ ] 13.3 Delete a task, refresh — task is absent; remaining tasks in the column retain correct sequential positions
- [ ] 13.4 Clear `localStorage` manually, refresh — app shows empty home state with no errors
- [ ] 13.5 Confirm `localStorage.getItem('flowboard_state')` contains `"version":"1"` field
