# engineering-governance Specification

## Purpose
TBD - created by archiving change add-app-foundation-react-ts-vite-vitest. Update Purpose after archive.
## Requirements
### Requirement: AGENTS.md defines binding engineering governance
The project SHALL include an `AGENTS.md` file at the project root (`flowboard/AGENTS.md`). `AGENTS.md` SHALL define: coding principles (SOLID, YAGNI, POLA, KISS), TDD-first mandate, AAA test pattern rules, test naming conventions, project structure, and forbidden patterns. All agents and contributors SHALL follow `AGENTS.md` rules on every task.

#### Scenario: AGENTS.md exists at project root
- **WHEN** the project root is listed
- **THEN** `AGENTS.md` is present at `flowboard/AGENTS.md`

#### Scenario: AGENTS.md contains TDD-first mandate
- **WHEN** `AGENTS.md` is read
- **THEN** it explicitly states that tests must be written before or alongside feature implementation

### Requirement: TDD-first is enforced on all feature tasks
Every feature implementation task SHALL have test coverage. The Reviewer agent SHALL block task completion if no test evidence exists. A task is only complete when both product code and test code are present and passing.

#### Scenario: Task with no tests is blocked
- **WHEN** the Reviewer evaluates a task that has product code changes but no corresponding test
- **THEN** the Reviewer returns BLOCKED and requests test coverage before approving

#### Scenario: Task with passing tests is approved
- **WHEN** the Reviewer evaluates a task with product code and passing tests
- **THEN** the Reviewer may return APPROVED if all other criteria are met

### Requirement: Tests follow AAA pattern with explicit comments
Every `it`/`test` block SHALL include `// Arrange`, `// Act`, and `// Assert` comment markers at the appropriate sections. Tests without these markers SHALL be flagged as non-compliant by the Reviewer.

#### Scenario: Test block includes AAA comments
- **WHEN** a test file is committed
- **THEN** every `it`/`test` block contains `// Arrange`, `// Act`, and `// Assert` comments

### Requirement: Test naming follows requirement-scenario convention
`describe` block names SHALL match the requirement name from the corresponding spec. `it`/`test` block names SHALL match the scenario description. This creates a direct traceability link from spec to test output.

#### Scenario: describe block matches requirement name
- **WHEN** a test file for a component is read
- **THEN** the outer `describe` block name matches the requirement name in the spec

#### Scenario: it block matches scenario name
- **WHEN** a test file for a component is read
- **THEN** each `it` block name matches a scenario from the spec

### Requirement: Forbidden patterns are prohibited in committed code
The following patterns SHALL NOT appear in committed source code: `any` TypeScript type without an explicit justification comment, `console.log` in production files, skipped tests (`it.skip`, `describe.skip`, `test.skip`), and direct mocking of the Zustand store in tests.

#### Scenario: No console.log in production code
- **WHEN** `npm run lint` is executed
- **THEN** no `console.log` statements are flagged in `src/**` files

#### Scenario: No skipped tests in committed code
- **WHEN** the test suite runs
- **THEN** no `skip` modifiers appear on any test or describe block

### Requirement: AGENTS.md includes DoD and quality gate sections
The `AGENTS.md` file SHALL be extended with the following new binding sections: (a) Standard Definition of Done (task-level and change-level); (b) Quality Gate Sequence (lint → test → validate → Reviewer); (c) Traceability Rule (requirement → scenario → test mandatory mapping); (d) Reviewer Verdict Format (READY / NOT READY with evidence structure).

#### Scenario: AGENTS.md contains DoD section
- **WHEN** `AGENTS.md` is read
- **THEN** it contains a "Definition of Done" section covering both task-level and change-level criteria

#### Scenario: AGENTS.md contains quality gate sequence
- **WHEN** `AGENTS.md` is read
- **THEN** it contains an ordered list of quality gates: lint, test, validate, Reviewer

#### Scenario: AGENTS.md contains traceability rule
- **WHEN** `AGENTS.md` is read
- **THEN** it explicitly states that every requirement → scenario → test link must be confirmed in the Reviewer report

### Requirement: Reviewer verdict follows standard format
The Reviewer SHALL issue verdicts in the following format: `REVIEWER VERDICT: READY / NOT READY`, followed by tasks approved count, blockers list (or "none"), traceability table, changed files grouped by product code / tests / docs, and validation log (commands and output). No abbreviated verdicts are acceptable.

#### Scenario: READY verdict includes all required sections
- **WHEN** the Reviewer issues a READY verdict
- **THEN** the report contains: verdict line, tasks approved count, blockers: none, traceability table, changed files summary, validation log

#### Scenario: NOT READY verdict includes specific blockers
- **WHEN** the Reviewer issues a NOT READY verdict
- **THEN** the report contains the verdict line and a specific, actionable list of blockers

