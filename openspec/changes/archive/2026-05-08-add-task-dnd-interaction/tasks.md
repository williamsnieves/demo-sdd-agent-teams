## 1. TaskCard — Drag Source

- [ ] 1.1 Add `draggable={true}` attribute to the root element of `src/components/task/TaskCard.tsx`
- [ ] 1.2 Implement `onDragStart` handler: call `event.dataTransfer.setData('text/plain', task.id)` and set `event.dataTransfer.effectAllowed = 'move'`
- [ ] 1.3 Implement `onDragEnd` handler: reset any local drag state (opacity) back to default
- [ ] 1.4 Apply `opacity-50` Tailwind class to the card while dragging (use `useState` for `isDragging` local state toggled in `onDragStart`/`onDragEnd`)

## 2. Column — Drop Zone

- [ ] 2.1 Add `onDragOver` handler to `src/components/board/Column.tsx`: call `event.preventDefault()` and set `event.dataTransfer.dropEffect = 'move'` to allow drop
- [ ] 2.2 Add `onDragEnter` handler: increment a `dragDepth` counter (useState); set `isDragOver = true` when counter goes from 0 to 1
- [ ] 2.3 Add `onDragLeave` handler: decrement `dragDepth` counter; set `isDragOver = false` when counter reaches 0 (prevents flicker on child elements)
- [ ] 2.4 Add `onDrop` handler: call `event.preventDefault()`, read `taskId` via `event.dataTransfer.getData('text/plain')`, reset `isDragOver` and `dragDepth`, then call `moveTask(taskId, column.id)` if `taskId` is valid and `columnId` differs from the task's current column
- [ ] 2.5 Apply conditional Tailwind classes to the column container when `isDragOver = true`: `ring-2 ring-blue-400 bg-blue-50` to highlight the drop zone

## 3. Tests

- [ ] 3.1 Write Vitest unit test for `TaskCard` drag source: mock `dataTransfer`, simulate `dragstart`, assert `setData` called with task ID and card has reduced-opacity class
- [ ] 3.2 Write Vitest unit test for `Column` drop zone: mock `dataTransfer.getData` returning a valid taskId, simulate `dragover` + `drop`, assert `moveTask` store action called with correct `taskId` and `columnId`
- [ ] 3.3 Write Vitest unit test for same-column drop: assert `moveTask` is NOT called when dropped taskId already belongs to the target column
- [ ] 3.4 Write Vitest unit test for `dragenter`/`dragleave` counter: simulate nested child `dragleave` and verify `isDragOver` stays true until final leave
- [ ] 3.5 Write Playwright E2E test: drag a card from "Todo" column, drop onto "Done" column, assert card appears in "Done" and is absent from "Todo"

## 4. Keyboard Fallback Verification

- [ ] 4.1 Verify existing Up/Down reorder buttons in `TaskDetailPanel` still function correctly after DnD changes (run existing panel tests; add a regression test if missing)

## 5. Acceptance Validation

- [ ] 5.1 Run full Vitest suite (`npm run test -- --run`) and confirm no regressions
- [ ] 5.2 Run Playwright E2E (`npm run test:e2e`) for the DnD scenario and confirm PASS
- [ ] 5.3 Run `openspec validate add-task-dnd-interaction --json` and confirm `valid: true, issues: []`
