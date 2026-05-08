## Context

Five MVP changes have been planned and one (`flowboard-mvp-foundation`) has been implemented. The Reviewer agent has been applying informal quality gates based on its system prompt. This change makes those gates formal, consistent, and documented in `AGENTS.md` so they apply uniformly to all remaining implementation cycles.

The DoD and quality gate definitions live in two places:
1. **`AGENTS.md`** — binding rules read by every agent on every task.
2. **Spec files in this change** — the formal, testable requirements for the process itself.

## Goals / Non-Goals

**Goals:**
- Define the 5-step quality gate sequence: lint → test → `openspec validate` → Reviewer review → READY verdict.
- Define the Standard DoD checklist (per-task and per-change levels).
- Define the traceability rule: requirement → scenario → test, confirmed in every Reviewer report.
- Define the review checkpoint protocol and the mandatory READY / NOT READY verdict format.
- Extend `AGENTS.md` with these rules as new binding sections.

**Non-Goals:**
- CI/CD pipeline automation (GitHub Actions, pre-commit hooks).
- Automated traceability tooling beyond what OpenSpec's validate command already provides.
- Playwright / E2E infrastructure (out of scope for this change).
- Changing any existing product code or test files.

## Decisions

### Decision 1: DoD is defined at two levels — task and change

**Task-level DoD**: product code changed, test written and passing, lint clean on touched files.
**Change-level DoD**: all tasks complete, full suite passing, `openspec validate` clean, Reviewer issues READY.

Two levels prevents conflating "this task is done" with "this change is ready to archive."

### Decision 2: Quality gate sequence is strictly ordered

Lint → Test → Validate → Reviewer. Each gate must pass before the next is run. This prevents wasted Reviewer time on changes that fail basic automated checks.

### Decision 3: Traceability is confirmed in the Reviewer report, not inferred

The Reviewer's final report MUST include a traceability table (Requirement → Scenario → Test name). If any cell is empty, the Reviewer returns NOT READY. This makes traceability machine-auditable, not just hoped-for.

### Decision 4: Verdict format is binary with structured evidence

READY / NOT READY — no partial verdicts. Evidence must include: tasks approved count, blockers list, traceability table, changed files grouped by product/tests/docs, and validation log. This format is already in use by the Reviewer agent; this change formalises it.

### Decision 5: Rules extend AGENTS.md additively — no existing rules removed

All rules from `add-app-foundation-react-ts-vite-vitest` remain. New sections are appended. This avoids invalidating any in-progress work.

## Risks / Trade-offs

- **[Risk] Retroactive DoD application feels onerous for already-implemented changes** → Mitigation: `flowboard-mvp-foundation` already met these gates (170/170 tests, validate clean, Reviewer READY). The DoD formalises what was already done, not adds new work.
- **[Risk] Traceability table in Reviewer report adds overhead per task** → Mitigation: the table is compact (3 columns, one row per requirement); the benefit of catching missing coverage outweighs the overhead.

## Open Questions

- None blocking MVP.
