## Context

The FlowBoard project was bootstrapped with `npm create vite@latest -- --template react-ts` and extended manually with Tailwind CSS v3, Zustand v5, and Vitest. The actual stack is:

- **React 19** + **TypeScript ~6.0** — UI layer
- **Vite 8** — dev server and bundler
- **Vitest 4** — unit/integration test runner (`globals: true`, `jsdom` environment)
- **@testing-library/react 16** + **@testing-library/jest-dom 6** + **@testing-library/user-event 14** — component testing utilities
- **Tailwind CSS v3** + PostCSS + Autoprefixer — utility-first styling
- **Zustand v5** — global state management
- **ESLint 10** + `eslint-plugin-react-hooks` + `eslint-plugin-react-refresh` — static analysis

No `AGENTS.md` currently exists. Engineering principles have been applied informally.

## Goals / Non-Goals

**Goals:**
- Verify that `npm run test -- --run` passes cleanly and `npm run lint` reports no errors.
- Create `AGENTS.md` at `flowboard/AGENTS.md` with binding governance rules for all agents.
- Document the canonical project structure (`src/types`, `src/store`, `src/components/**`, `src/**/__tests__`).
- Codify: SOLID, YAGNI, POLA, KISS; TDD-first (tests before or alongside code); AAA pattern with explicit comments; `describe` = requirement, `it` = scenario.

**Non-Goals:**
- Changing any existing product code.
- Upgrading or swapping any dependency.
- Adding Playwright or E2E infrastructure (covered in `add-mvp-quality-gates-and-dod`).
- CI/CD pipeline configuration.

## Decisions

### Decision 1: AGENTS.md lives at `flowboard/AGENTS.md` (project root)

The OpenSpec toolchain and agent runners look for `AGENTS.md` at the repo/project root. Placing it at `flowboard/AGENTS.md` makes it co-located with `package.json` and discoverable by all agents operating in that directory.

### Decision 2: TDD-first is mandatory, not advisory

All feature tasks require a failing test written before or alongside implementation. This is enforced by the Reviewer agent's gate — tasks without test evidence are blocked. The rule is explicit in AGENTS.md so agents cannot skip it.

### Decision 3: AAA comments are mandatory in every test block

`// Arrange`, `// Act`, `// Assert` comments must appear in every `it`/`test` block. This is machine-checkable by the Reviewer and ensures traceability from requirement → scenario → test.

### Decision 4: `describe` block = requirement name; `it` block = scenario name

This naming convention creates a direct link between spec scenarios and test output, making traceability audits mechanical rather than interpretive.

### Decision 5: Forbidden patterns codified in AGENTS.md

- No `any` in TypeScript without explicit justification comment.
- No `console.log` in production code.
- No skipped tests (`it.skip`, `describe.skip`) left in committed code.
- No mocking of the Zustand store — test against real store state.

## Risks / Trade-offs

- **[Risk] AGENTS.md rules not enforced automatically** → Mitigation: Reviewer agent reads AGENTS.md as part of every task gate; violations block task completion.
- **[Risk] Existing test files may not fully comply with AAA/naming rules** → Mitigation: tasks.md includes a compliance audit step; non-compliant tests are updated as part of this change.

## Open Questions

- None blocking.
