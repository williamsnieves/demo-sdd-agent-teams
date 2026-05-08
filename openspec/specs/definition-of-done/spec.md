# definition-of-done Specification

## Purpose
TBD - created by archiving change add-mvp-quality-gates-and-dod. Update Purpose after archive.
## Requirements
### Requirement: Task-level Definition of Done
A task SHALL be considered complete only when ALL of the following are true: (a) product code change exists under `src/**`; (b) a corresponding test exists and passes; (c) `npm run lint` reports no errors on touched files; (d) the Reviewer has issued APPROVED for the task.

#### Scenario: Task marked complete with all DoD criteria met
- **WHEN** a task has product code, passing tests, clean lint, and Reviewer APPROVED
- **THEN** the task may be marked `[x]` in `tasks.md`

#### Scenario: Task blocked when test is missing
- **WHEN** a task has product code changes but no corresponding test
- **THEN** the task SHALL NOT be marked complete and the Reviewer returns BLOCKED

#### Scenario: Task blocked when lint fails
- **WHEN** a task introduces lint errors in touched files
- **THEN** the task SHALL NOT be marked complete until lint is clean

### Requirement: Change-level Definition of Done
A change SHALL be considered complete and ready for archive only when ALL of the following are true: (a) all tasks in `tasks.md` are marked `[x]`; (b) the full test suite passes with no regressions; (c) `openspec validate <change>` returns `valid: true, issues: []`; (d) the Reviewer has issued a READY verdict with full evidence.

#### Scenario: Change archived only after all tasks complete
- **WHEN** one or more tasks in `tasks.md` remain unchecked
- **THEN** the change SHALL NOT be archived

#### Scenario: Change archived only after READY verdict
- **WHEN** the Reviewer issues NOT READY with blockers listed
- **THEN** the change SHALL NOT be archived until blockers are resolved and a new READY verdict is issued

