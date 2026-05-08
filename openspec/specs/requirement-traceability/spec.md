# requirement-traceability Specification

## Purpose
TBD - created by archiving change add-mvp-quality-gates-and-dod. Update Purpose after archive.
## Requirements
### Requirement: Every requirement has at least one scenario
Every `### Requirement:` block in a spec file SHALL contain at least one `#### Scenario:` block. A spec with a requirement and no scenario is incomplete and SHALL fail `openspec validate`.

#### Scenario: Requirement with scenario passes validation
- **WHEN** `openspec validate` runs on a change whose specs have at least one scenario per requirement
- **THEN** the validate result is `valid: true`

### Requirement: Every scenario maps to a named test
Every `#### Scenario:` in a spec file SHALL have a corresponding `it`/`test` block in the test suite. The `it` block name SHALL match or closely paraphrase the scenario name. The Reviewer SHALL confirm this mapping explicitly in the final report.

#### Scenario: Scenario has matching test
- **WHEN** the Reviewer audits the test suite
- **THEN** every spec scenario has an identifiable matching `it` block in the test files

#### Scenario: Orphaned scenario is flagged
- **WHEN** a spec scenario has no corresponding test
- **THEN** the Reviewer returns NOT READY and lists the unmatched scenario as a blocker

### Requirement: Reviewer report includes traceability table
The Reviewer's final report SHALL include a traceability table with three columns: Requirement, Scenario, Test name. Every requirement–scenario pair SHALL appear as a row. If any row's test name cell is empty, the Reviewer SHALL return NOT READY.

#### Scenario: Traceability table complete
- **WHEN** the Reviewer produces a final report and all scenarios have matching tests
- **THEN** the traceability table has no empty test name cells and the verdict is READY

#### Scenario: Traceability table incomplete
- **WHEN** the Reviewer produces a final report and one or more scenarios lack matching tests
- **THEN** the traceability table has empty cells and the verdict is NOT READY

