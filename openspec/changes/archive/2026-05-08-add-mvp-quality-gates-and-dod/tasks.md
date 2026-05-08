## 1. Extend AGENTS.md with DoD and Quality Gates

- [ ] 1.1 Open `flowboard/AGENTS.md` (created by `add-app-foundation-react-ts-vite-vitest`) and append a "Definition of Done" section covering task-level DoD (product code + test + lint + Reviewer APPROVED) and change-level DoD (all tasks checked + full suite passing + validate clean + Reviewer READY)
- [ ] 1.2 Append a "Quality Gate Sequence" section: ordered list — (1) `npm run lint`, (2) `npm run test -- --run`, (3) `openspec validate <change> --json`, (4) Reviewer review, (5) Reviewer verdict; note that each gate must pass before proceeding to the next
- [ ] 1.3 Append a "Traceability Rule" section: every requirement must have at least one scenario; every scenario must map to a named `it` block; the Reviewer report must include a traceability table (Requirement | Scenario | Test name) with no empty cells
- [ ] 1.4 Append a "Reviewer Verdict Format" section defining the mandatory report structure: verdict line, tasks approved, blockers (or none), traceability table, changed files grouped by product/tests/docs, validation log

## 2. Verify Quality Gate Commands

- [ ] 2.1 Run `npm run lint` from `flowboard/` and confirm exit code 0; document result
- [ ] 2.2 Run `npm run test -- --run` from `flowboard/` and confirm all tests pass; document total count and exit code
- [ ] 2.3 Run `openspec validate add-mvp-quality-gates-and-dod --json` from the workspace root and confirm `valid: true, issues: []`

## 3. Validate All Existing Changes

- [ ] 3.1 Run `openspec validate flowboard-mvp-foundation --json` and confirm `valid: true`
- [ ] 3.2 Run `openspec validate add-task-dnd-interaction --json` and confirm `valid: true`
- [ ] 3.3 Run `openspec validate add-board-management-basics --json` and confirm `valid: true`
- [ ] 3.4 Run `openspec validate add-task-priority-and-due-date --json` and confirm `valid: true`
- [ ] 3.5 Run `openspec validate add-app-foundation-react-ts-vite-vitest --json` and confirm `valid: true`

## 4. Acceptance Validation

- [ ] 4.1 Confirm `AGENTS.md` contains all four new sections: DoD, Quality Gate Sequence, Traceability Rule, Reviewer Verdict Format
- [ ] 4.2 Run `npm run lint` — confirm zero errors
- [ ] 4.3 Run `npm run test -- --run` — confirm all tests pass with no regressions
- [ ] 4.4 Run `openspec validate add-mvp-quality-gates-and-dod --json` — confirm `valid: true, issues: []`
