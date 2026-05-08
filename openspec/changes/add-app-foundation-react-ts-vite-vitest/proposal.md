## Why

The FlowBoard application was scaffolded and built without a formal engineering governance baseline. As more specs are layered on top, contributors need explicit rules for tooling, testing discipline, code quality principles, and definition of done — otherwise each change risks drifting in style, test coverage, and correctness standards.

## What Changes

- Formally specify and verify the **React 19 + TypeScript + Vite + Vitest** scaffold baseline already in place.
- Create `AGENTS.md` in the project root to codify engineering governance: SOLID, YAGNI, POLA, KISS principles; TDD-first requirement; AAA test pattern; naming conventions; forbidden patterns.
- Verify Vitest baseline configuration: `globals: true`, `jsdom` environment, `setupFiles` wiring `@testing-library/jest-dom`.
- Verify ESLint configuration with `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh`.
- Establish `npm run test -- --run` as the canonical CI test command and `npm run lint` as the canonical lint command.
- No new product features — this change is governance and engineering infrastructure only.

## Capabilities

### New Capabilities

- `app-scaffold-baseline`: Documents and verifies the React + TypeScript + Vite scaffold, Tailwind CSS v3, Zustand, and Vitest configuration as the canonical project foundation.
- `engineering-governance`: Defines AGENTS.md with coding principles (SOLID, YAGNI, POLA, KISS), TDD-first mandate, AAA test pattern, naming conventions, and forbidden patterns that all future changes must follow.

### Modified Capabilities

## Impact

- New file: `AGENTS.md` at the project root (`flowboard/AGENTS.md`) — governance document read by all agents and contributors.
- No changes to `src/**` product code.
- No new dependencies — all tooling already installed.
- All subsequent changes (`add-task-dnd-interaction`, `add-board-management-basics`, `add-task-priority-and-due-date`, `add-mvp-quality-gates-and-dod`) MUST comply with `AGENTS.md`.
