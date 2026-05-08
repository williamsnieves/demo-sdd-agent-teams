## 1. Verify Scaffold Baseline

- [ ] 1.1 Run `npm run lint` in `flowboard/` and confirm zero errors; fix any ESLint violations found
- [ ] 1.2 Run `npm run test -- --run` and confirm all existing tests pass; note total count as baseline
- [ ] 1.3 Run `npm run build` and confirm the production build completes without TypeScript or bundler errors
- [ ] 1.4 Verify `src/setupTests.ts` imports `@testing-library/jest-dom` and jest-dom matchers are available globally (no import needed in test files)
- [ ] 1.5 Verify `vite.config.ts` has `globals: true`, `environment: 'jsdom'`, and `setupFiles: ['src/setupTests.ts']`

## 2. Create AGENTS.md

- [ ] 2.1 Create `flowboard/AGENTS.md` with the following sections: Project overview, Stack (React 19 + TS + Vite + Vitest + Tailwind + Zustand), Project structure (`src/types`, `src/store`, `src/components/**`, co-located `__tests__` or `*.test.tsx`)
- [ ] 2.2 Add Coding Principles section: SOLID (single responsibility per component/action), YAGNI (no features beyond spec), POLA (least surprising behaviour), KISS (simplest solution that passes tests)
- [ ] 2.3 Add TDD-first mandate: tests must be written before or alongside product code; no task is complete without passing tests
- [ ] 2.4 Add Test conventions: every `it`/`test` block MUST include `// Arrange`, `// Act`, `// Assert` comments; `describe` = requirement name; `it` = scenario name
- [ ] 2.5 Add Forbidden patterns: no `any` without justification comment; no `console.log` in `src/**`; no `it.skip`/`describe.skip`/`test.skip` in committed code; no mocking of Zustand store (test real store state)
- [ ] 2.6 Add Commands reference: `npm run dev`, `npm run build`, `npm run lint`, `npm run test -- --run`

## 3. AAA Compliance Audit

- [ ] 3.1 Audit all existing test files in `src/` for missing `// Arrange`, `// Act`, `// Assert` comments; add missing markers to non-compliant test blocks
- [ ] 3.2 Audit `describe` and `it` block names for requirement-scenario naming convention; update names that do not follow the pattern

## 4. Acceptance Validation

- [ ] 4.1 Run `npm run lint` — confirm zero errors after any fixes
- [ ] 4.2 Run `npm run test -- --run` — confirm all tests pass with no regressions
- [ ] 4.3 Confirm `AGENTS.md` exists at `flowboard/AGENTS.md` and contains all required sections
- [ ] 4.4 Run `openspec validate add-app-foundation-react-ts-vite-vitest --json` and confirm `valid: true, issues: []`
