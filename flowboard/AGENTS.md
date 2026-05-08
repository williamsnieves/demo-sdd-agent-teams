# FlowBoard — Agent Guidelines

## Project Overview
FlowBoard is a Kanban board MVP built to demonstrate spec-driven development with OpenSpec. It allows users to create boards, manage tasks across Todo/Doing/Done columns, drag tasks between columns, set task priority and due dates, and persist state in localStorage.

## Stack
- **Runtime**: React 19 + TypeScript ~6.0
- **Build**: Vite 8
- **Testing**: Vitest 4 with globals, jsdom, @testing-library/react, @testing-library/jest-dom, @testing-library/user-event
- **Styles**: Tailwind CSS v3
- **State**: Zustand v5 with `persist` middleware (localStorage key: `flowboard_state`)
- **E2E**: Playwright (chromium, port 5299)

## Project Structure
```
flowboard/
  src/
    types/          # Shared TypeScript types and constants (index.ts)
    store/          # Zustand stores (useBoardStore.ts, useUIStore.ts)
    components/
      board/        # Board-level components (Column, BoardHeader, BoardView)
      layout/       # App shell (MainContent, EmptyHomeState)
      modals/       # Modal dialogs (CreateBoardModal, DeleteBoardModal)
      sidebar/      # Navigation sidebar
      task/         # Task components (TaskCard, AddTaskButton, TaskDetailPanel)
    setupTests.ts   # Global test setup (@testing-library/jest-dom)
  e2e/              # Playwright E2E specs
```

## Coding Principles
- **SOLID**: Each component and store action has a single responsibility. No component manages both UI state and domain logic.
- **YAGNI**: Implement only what the current spec requires. No speculative abstractions or future-proofing.
- **POLA**: Prefer the least surprising behavior. Avoid clever solutions that require explanation.
- **KISS**: Choose the simplest solution that makes the tests pass.

## TDD-First Mandate
Tests MUST be written before or alongside product code. No task is considered complete without:
1. A corresponding test that was RED before implementation
2. The test turning GREEN after implementation
3. The full test suite passing with no regressions
4. Reviewer APPROVED for the task group

## Test Conventions
- Every `it`/`test` block MUST include exactly these three comment lines in order:
  ```
  // Arrange
  // Act
  // Assert
  ```
- `describe` block name = the requirement name from the spec
- `it` block name = the scenario name from the spec
- Use `vi.fn()` for mocks (never `jest.fn()`)
- Import from `vitest`: `import { describe, it, expect, vi, beforeEach } from 'vitest'`
- Use `@testing-library/user-event` for user interaction simulation
- Call `cleanup` after each test: `afterEach(cleanup)`
- Never mock the Zustand store — test against real store state

## Forbidden Patterns
- No `any` type without an inline justification comment
- No `console.log` in `src/**` (use test assertions, not logs)
- No `it.skip`, `describe.skip`, or `test.skip` in committed code
- No mocking of the Zustand store (test with real store via `useBoardStore.setState(...)`)
- No DnD libraries — native HTML5 Drag and Drop API only

## Commands Reference
| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server (port 5173 by default) |
| `npm run build` | Production build with TypeScript compilation |
| `npm run lint` | Run ESLint on all source files |
| `npm run test -- --run` | Run full Vitest suite once (CI mode) |
| `npx playwright test` | Run Playwright E2E tests (requires dev server on port 5299) |

## Definition of Done

### Task-level DoD
A task is complete ONLY when ALL of the following are true:
1. Product code change exists under `src/**`
2. A corresponding test exists and passes (was RED before implementation, GREEN after)
3. `npm run lint` reports zero errors on touched files
4. The Reviewer has issued **APPROVED** for the task group

### Change-level DoD
A change is ready for archive ONLY when ALL of the following are true:
1. All tasks in `tasks.md` are marked `[x]`
2. The full test suite passes with no regressions (`npm run test -- --run`)
3. `openspec validate <change>` returns `valid: true, issues: []`
4. The Reviewer has issued a **READY** verdict with full evidence

## Quality Gate Sequence
Every change MUST pass these five gates in strict order before the Reviewer may issue READY:

1. **`npm run lint`** — ESLint must exit with code 0, zero errors
2. **`npm run test -- --run`** — Vitest must exit with code 0, all tests passing
3. **`openspec validate <change> --json`** — must return `"valid": true, "issues": []`
4. **Reviewer reviews** all tasks against spec artifacts (requirements, scenarios, test names)
5. **Reviewer issues verdict** — READY or NOT READY with full evidence

Each gate MUST pass before proceeding to the next. If gate N fails, gates N+1 through 5 are skipped until the failure is resolved.

## Traceability Rule
Every spec artifact MUST maintain a complete requirement → scenario → test chain:

- Every `### Requirement:` block MUST contain at least one `#### Scenario:` block
- Every `#### Scenario:` MUST have a corresponding named `it(...)` block in the test suite
- The `it` block name MUST match or closely paraphrase the scenario name
- The Reviewer's final report MUST include a traceability table with three columns:

| Requirement | Scenario | Test name |
|---|---|---|
| (requirement text) | (scenario name) | `it('...')` |

No cell in the table may be empty. An empty Test name cell means the scenario is untested and the verdict MUST be NOT READY.

## Reviewer Verdict Format
All Reviewer verdicts MUST follow this exact structure — no abbreviated verdicts are acceptable:

```
REVIEWER VERDICT: READY / NOT READY

Tasks approved: <N of M>
Blockers: none / <specific actionable list>

Traceability:
| Requirement | Scenario | Test name |
|---|---|---|
| ... | ... | ... |

Changed files:
- Product: <list of src/** files>
- Tests: <list of test files>
- Docs: <list of doc files, if any>

Validation log:
- npm run lint: <result>
- npm run test -- --run: <X/X passing, exit code>
- openspec validate <change> --json: <valid: true/false, issues count>
```

**READY** requires: all tasks approved, no blockers, complete traceability table, all validation gates passed.
**NOT READY** requires: verdict line + specific actionable blocker list. The change MUST NOT be archived until a subsequent READY verdict is issued.
