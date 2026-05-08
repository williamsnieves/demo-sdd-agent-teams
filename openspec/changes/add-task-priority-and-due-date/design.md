## Context

The `Task` interface in `src/types/index.ts` currently has `id`, `boardId`, `columnId`, `title`, `description?`, `position`, `createdAt`, `updatedAt`. The Zustand store's `createTask` takes `(columnId, title)` and `updateTask` accepts `Partial<Pick<Task, 'title' | 'description'>>`.

This change extends the type, both store actions, and three UI surfaces (TaskCard, AddTaskButton quick-add, TaskDetailPanel) to support `priority` and `dueDate`. All existing `Task` records stored in localStorage will lack these fields; they must default gracefully on read.

## Goals / Non-Goals

**Goals:**
- `Priority` type union: `'low' | 'medium' | 'high'`; default `'medium'` on create.
- `dueDate?: string` (ISO 8601 date, e.g. `"2026-05-15"`); optional, undefined means no due date.
- `createTask` extended signature: `(columnId, title, priority?, dueDate?)`.
- `updateTask` partial pick extended to include `priority` and `dueDate`.
- `TaskCard` shows a priority badge (colour-coded pill) and due date label (if set).
- Quick-add in `AddTaskButton` gains a priority toggle (3 buttons: Low / Medium / High) and an optional date picker (`<input type="date">`).
- `TaskDetailPanel` gains a Priority dropdown and Due Date date input, pre-filled on open.
- Validation: priority must be `'low'|'medium'|'high'`; dueDate must be a valid date string or empty.

**Non-Goals:**
- Sorting or filtering tasks by priority or due date.
- Overdue highlighting or visual indicators beyond the date label.
- Reminders or notifications.
- Backend persistence — localStorage only.

## Decisions

### Decision 1: `priority` defaults to `'medium'` in `createTask`, not required in quick-add

Requiring priority on every quick-add adds friction. Default `'medium'` is the middle ground — users can change it in the panel. The quick-add UI shows the toggle pre-selected on `'medium'`.

### Decision 2: `dueDate` stored as ISO 8601 string, not `Date` object

Strings serialise cleanly to/from JSON/localStorage without `JSON.parse` date-revival logic. The native `<input type="date">` returns and accepts ISO date strings natively. Comparisons (for future filtering) work correctly on ISO strings.

### Decision 3: Existing tasks with missing fields default gracefully — no migration

`priority` defaults to `'medium'` and `dueDate` defaults to `undefined` in the store's rehydration handler (`onRehydrateStorage`) via nullish coalescing when reading tasks. No explicit migration step needed.

**Alternative considered**: versioned migration (increment `version` to `'2'`) — rejected; overkill for additive optional fields.

### Decision 4: Priority badge colours via Tailwind classes in a lookup map

```ts
const PRIORITY_STYLES = {
  low: 'bg-green-100 text-green-700',
  medium: 'bg-yellow-100 text-yellow-700',
  high: 'bg-red-100 text-red-700',
}
```

Defined in `src/types/index.ts` alongside the `Priority` type so it stays co-located with the domain model.

### Decision 5: Validation is pure — reject invalid priority at store boundary

`createTask` and `updateTask` validate that priority is one of the three enum values; if not, they ignore the value and keep the current/default. Date validation checks `!isNaN(new Date(dueDate).getTime())` for non-empty strings.

## Risks / Trade-offs

- **[Risk] Quick-add UI becomes crowded with priority toggle + date input** → Mitigation: priority toggle is compact (3 small buttons); date input is optional and below title. UX remains lightweight.
- **[Risk] `<input type="date">` formatting varies by locale in browser** → Mitigation: store and read ISO strings regardless; display uses the browser's locale rendering which is acceptable for MVP.
- **[Risk] Existing `useBoardStore` tests break if `createTask` signature changes** → Mitigation: new parameters are optional with defaults; existing calls remain valid.

## Open Questions

- None blocking MVP.
