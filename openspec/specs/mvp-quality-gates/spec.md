# mvp-quality-gates Specification

## Purpose
TBD - created by archiving change add-mvp-quality-gates-and-dod. Update Purpose after archive.
## Requirements
### Requirement: Quality gate sequence is enforced before archiving
Every change SHALL pass a strictly ordered 5-step quality gate sequence before the Reviewer may issue a READY verdict: (1) `npm run lint` exits with code 0, (2) `npm run test -- --run` exits with code 0, (3) `openspec validate <change>` returns `valid: true, issues: []`, (4) Reviewer reviews all tasks against spec artifacts, (5) Reviewer issues READY or NOT READY verdict.

#### Scenario: Lint gate passes
- **WHEN** `npm run lint` is executed on the codebase
- **THEN** ESLint exits with code 0 and reports zero errors

#### Scenario: Test gate passes
- **WHEN** `npm run test -- --run` is executed
- **THEN** Vitest exits with code 0 and all tests pass

#### Scenario: Validate gate passes
- **WHEN** `openspec validate <change-name> --json` is executed
- **THEN** the result contains `"valid": true` and `"issues": []`

#### Scenario: Reviewer blocks on failed gate
- **WHEN** any of the three automated gates (lint, test, validate) fails
- **THEN** the Reviewer SHALL NOT issue a READY verdict and SHALL report the failing gate as a blocker

### Requirement: Quality gate sequence is strictly ordered
The quality gates SHALL be run in order: lint first, then test, then validate, then Reviewer review. A later gate SHALL NOT be run if an earlier gate fails.

#### Scenario: Test gate skipped when lint fails
- **WHEN** `npm run lint` exits with errors
- **THEN** the test gate is not run until lint is fixed and passes

