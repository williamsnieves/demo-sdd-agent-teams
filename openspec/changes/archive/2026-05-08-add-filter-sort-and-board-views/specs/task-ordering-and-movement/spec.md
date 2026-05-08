## MODIFIED Requirements

### Requirement: Tasks display in defined position order within a column
Each column SHALL render its tasks in ascending `position` order (0 = top) **when the active sort mode is `position`**. When the active sort mode is `priority` or `due-date`, tasks SHALL render in the sort-defined order instead. Position values SHALL remain non-negative integers assigned sequentially and SHALL NOT be mutated by a sort mode change. Two tasks in the same column SHALL NOT share the same position value.

#### Scenario: Tasks render top-to-bottom by position when sort mode is position
- **WHEN** the active sort mode is `position` and a column contains multiple tasks
- **THEN** the task with the lowest position value SHALL appear at the top and the task with the highest position value SHALL appear at the bottom

#### Scenario: Tasks render in sort order when sort mode is not position
- **WHEN** the active sort mode is `priority` or `due-date`
- **THEN** tasks within each column render in the sort-defined order, not by stored position values

#### Scenario: Position is sequential with no gaps
- **WHEN** any task in a column is created, deleted, or moved
- **THEN** the remaining tasks SHALL be renumbered sequentially starting from 0 with no gaps
