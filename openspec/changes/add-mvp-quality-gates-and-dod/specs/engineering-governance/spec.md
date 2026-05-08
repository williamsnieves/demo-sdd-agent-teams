## ADDED Requirements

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
