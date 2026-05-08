## Context

FlowBoard has no application yet. This design establishes the full client-side foundation: tech stack, data model, state management, persistence, and component architecture. All subsequent changes (`add-task-dnd-interaction`, `add-board-management-basics`, `add-task-priority-and-due-date`) layer on top of this foundation, so structural decisions made here have high leverage.

Stack baseline: **React + TypeScript + Vite** (spec 5 will scaffold this). Styling: **Tailwind CSS** throughout. No backend — all data lives in `localStorage`.

UI reference: `docs/screen01.png` (board view), `docs/screen02.png` (create board modal), `docs/screen03.png` (task detail right-side panel).

## Goals / Non-Goals

**Goals:**
- Define the domain data model (`Board`, `Column`, `Task`) with typed interfaces
- Choose and justify a state management approach
- Define the `localStorage` persistence contract and write strategy
- Establish the component tree and layout architecture
- Document the position/reorder algorithm
- Document the task detail panel interaction pattern

**Non-Goals:**
- Backend API design (out of scope for this change)
- Drag-and-drop internals (owned by `add-task-dnd-interaction`)
- Board rename/delete flows (owned by `add-board-management-basics`)
- Priority, due date, assignee fields (owned by `add-task-priority-and-due-date`)
- Authentication, multi-user, real-time sync

## Decisions

### Decision 1: State management — Zustand

**Choice**: Zustand store as the single source of truth.

**Why Zustand over alternatives**:

| Option | Verdict |
|---|---|
| `useState` / prop drilling | Rejected — board + column + task state is deeply shared; prop drilling is unmanageable |
| React Context + `useReducer` | Viable but verbose; re-render footprint is harder to control |
| Redux Toolkit | Overkill for MVP; significant boilerplate |
| **Zustand** | Minimal API, no boilerplate, co-located actions, fine-grained subscriptions, trivially wraps `localStorage` persistence |

The store exposes slices: `boards`, `columns`, `tasks`, `activeBoardId`, plus actions (`createBoard`, `createTask`, `updateTask`, `deleteTask`, `moveTask`, `reorderTask`, `setActiveBoard`). Every action writes to `localStorage` after mutating state.

---

### Decision 2: Domain data model

```typescript
interface Board {
  id: string;          // crypto.randomUUID()
  name: string;
  description?: string;
  color: BoardColor;   // 'blue' | 'dark' | 'green' | 'red' | 'orange'
  createdAt: string;   // ISO 8601
}

interface Column {
  id: string;
  boardId: string;
  name: 'Todo' | 'Doing' | 'Done';
  position: 0 | 1 | 2;           // fixed for MVP
}

interface Task {
  id: string;
  boardId: string;
  columnId: string;
  title: string;
  description?: string;
  position: number;               // sequential integer, 0 = top
  createdAt: string;
  updatedAt: string;
}

interface AppState {
  version: '1';
  boards: Board[];
  columns: Column[];
  tasks: Task[];
  activeBoardId: string | null;
}
```

**Why flat arrays over nested maps**: Simpler JSON serialisation for `localStorage`. Board → Column → Task relationships are resolved by filtering on `boardId` / `columnId` at render time. For MVP data sizes this is negligible cost.

**Why `crypto.randomUUID()`**: Built-in browser API, no extra dependency, collision-resistant. Produces the `FB-<id>` reference shown in screen03 (display as first 8 chars prefixed with `FB-`).

---

### Decision 3: localStorage persistence strategy — write-on-every-mutation, full state

**Choice**: After every Zustand action, serialise and write the complete `AppState` JSON to `localStorage` under the key `flowboard_state`.

**Why full-state write over partial/delta**:
- Simplest correctness guarantee — no partial-write inconsistency
- MVP data sizes (boards × columns × tasks) are well within the 5 MB localStorage limit
- No debounce or batching needed; mutations are user-initiated and infrequent

**Read strategy**: On app init, Zustand's `persist` middleware reads `flowboard_state`, validates `version === '1'`, and hydrates state. If version is missing or unknown the stored data is discarded and state initialises to empty.

---

### Decision 4: No URL routing for MVP

**Choice**: Active board is tracked as `activeBoardId` in Zustand state. No React Router.

**Why**: A board list + single board view does not need URL-addressable routes in a local-only MVP. Adding React Router now would introduce `<BrowserRouter>` / hash-router decisions that are irrelevant until the app has a backend. This can be added later without breaking state or persistence contracts.

---

### Decision 5: Component architecture

```
App
├── Sidebar                          (fixed left panel, Tailwind w-56 bg-white border-r)
│   ├── Logo + Brand
│   ├── BoardNavList                 (maps boards to nav items)
│   │   └── BoardNavItem             (active state via activeBoardId)
│   ├── CreateBoardButton            (triggers modal)
│   └── FooterNav                   (Help, Sign Out, UserAvatar)
│
├── MainContent                      (flex-1, overflow-hidden)
│   ├── EmptyHomeState               (when activeBoardId = null && boards.length = 0)
│   ├── BoardView                    (when activeBoardId is set)
│   │   ├── BoardHeader              (title, breadcrumb, Filter/Sort placeholders)
│   │   └── ColumnList               (flex-row, 3 columns, gap-4)
│   │       └── Column               (flex-col, min-h-screen-fraction)
│   │           ├── ColumnHeader     (name + task count badge)
│   │           ├── TaskList         (sorted by position)
│   │           │   └── TaskCard     (click → opens panel)
│   │           └── AddTaskButton
│   └── TaskDetailPanel              (fixed right overlay, Tailwind translate-x transition)
│
└── CreateBoardModal                 (portal overlay, centered)
```

---

### Decision 6: Task detail panel — right-side slide overlay

**Choice**: `TaskDetailPanel` is a fixed right-side panel (`fixed inset-y-0 right-0 w-96`) that slides in with a Tailwind `translate-x` transition (`transition-transform duration-300`). It overlays the board without navigating away.

**Why slide panel over centered modal**: Matches screen03 design reference exactly. The panel keeps the board visible (providing context of where the task lives), which is preferable UX for a task management tool.

Panel content (MVP scope only, scoped to `task-crud` and `task-ordering-and-movement` specs):
- Header: `FB-{id[:8]} • TASK DETAILS`, close button (×)
- Title field (required, editable)
- Description textarea (optional)
- Status dropdown (Todo / Doing / Done → drives column move)
- Up / Down reorder buttons
- Action row: Delete Task (destructive, left), Cancel + Save Changes (right)

Fields shown in screen03 but **out of scope for this change**: Priority, Assignee, Due Date, Attachments. These slots SHALL be visually absent from the panel until their owning specs are implemented.

---

### Decision 7: Position reorder algorithm

```
CREATE task in column C:
  task.position = tasks.filter(t => t.columnId === C).length  // append to bottom

DELETE task from column C:
  remove task
  renumber remaining: sorted by position → assign 0, 1, 2...

MOVE task from column A → column B:
  remove from A → renumber A
  append to B at position = B.tasks.length → renumber B

REORDER up (task T in column C):
  above = task with position === T.position - 1
  swap T.position and above.position
  (no full renumber needed; positions remain gap-free after swap)

REORDER down (task T in column C):
  below = task with position === T.position + 1
  swap T.position and below.position
```

This keeps positions as sequential integers with no gaps at all times.

---

### Decision 8: Create Board modal

Centered modal portal (`fixed inset-0 bg-black/50 flex items-center justify-center`). Board Name input auto-focused. Color swatches: 5 options (`blue`, `dark`, `green`, `red`, `orange`) rendered as 56×56 Tailwind `rounded-xl` divs with a ring indicator on selection. Submission validates non-empty name; on success: creates Board + 3 Columns, sets `activeBoardId`, closes modal.

## Risks / Trade-offs

- **localStorage size limit (~5 MB)** → Mitigated by MVP's small data footprint. If boards × tasks grow large, a migration to IndexedDB can be done in a future change without altering the spec contracts.
- **localStorage cleared by user or browser** → Handled by the empty-state spec; the app recovers gracefully with zero boards.
- **Position consistency bugs during concurrent actions** → Mitigated by always renumbering sequentially after every mutation; no optimistic partial updates.
- **Panel animation jank on low-end devices** → Mitigated by using CSS `transform` (`translate-x`) rather than layout-triggering properties; Tailwind's `transition-transform` is GPU-composited.
- **No URL sharing of boards** → Accepted trade-off for MVP; noted as a known limitation for users who expect shareable links.
- **Zustand `persist` middleware couples state shape to storage schema** → Version field in `AppState` provides a migration escape hatch; breaking state changes increment version and discard old data.

## Migration Plan

No existing data to migrate. On first deployment:
1. App loads, `localStorage` is empty → initialises to empty state with `version: '1'`.
2. User creates boards and tasks → state is written incrementally.

Rollback: clearing `localStorage` resets the app to first-load state. No server-side rollback needed.

## Open Questions

- **Color token naming**: Should `BoardColor` be a CSS color value (`#3B82F6`) or a semantic token (`blue`) resolved to Tailwind classes at render time? Recommend semantic token to keep storage schema decoupled from Tailwind class names.
- **`activeBoardId` persistence**: Should the last-active board be restored on reload? Currently included in `AppState` (and therefore persisted). If this causes confusing UX it can be excluded from the persisted slice.
