## Why

Individual changes have been implemented with passing tests, but there is no unified, enforceable Definition of Done or quality gate process that applies consistently across all MVP changes. Without explicit DoD and traceability rules, the Reviewer agent has no authoritative checklist to enforce, and changes can be archived without meeting a minimum quality bar.

## What Changes

- Define a **Standard Definition of Done (DoD)** that every task and change must satisfy before being marked complete or archived.
- Define **MVP quality gates**: lint must pass (`npm run lint`), all tests must pass (`npm run test -- --run`), `openspec validate <change>` must return `valid: true`, and a Reviewer verdict of READY must be issued.
- Define the **requirement → scenario → test traceability rule**: every requirement in a spec SHALL have at least one scenario; every scenario SHALL map to a named test (`describe` / `it`); the traceability chain SHALL be explicitly confirmed in the Reviewer's final report.
- Define the **review checkpoint protocol**: before any change is archived, the Reviewer agent must issue a binary READY / NOT READY verdict supported by evidence (test output, validate output, traceability summary, changed files list).
- Extend `AGENTS.md` with the DoD, quality gates, and traceability rules as binding sections.
- No new product UI features.

## Capabilities

### New Capabilities

- `mvp-quality-gates`: Formal definition of the quality gate sequence (lint → test → validate → Reviewer verdict) that every change must pass before archiving.
- `definition-of-done`: Standard DoD checklist that applies to every task and change: product code changed, test coverage present and passing, lint clean, validate clean, Reviewer READY.
- `requirement-traceability`: Explicit rule that every requirement → scenario → test link must be confirmed and documented in the Reviewer's final report before a change can be archived.

### Modified Capabilities

- `engineering-governance`: `AGENTS.md` is extended to include the DoD, quality gates, and traceability rules as new binding sections (additive — no existing rules removed).

## Impact

- `flowboard/AGENTS.md` — extended with DoD, quality gate sequence, and traceability mandate sections.
- No changes to `src/**` product code.
- No new dependencies.
- Applies retroactively as the closure standard for all MVP changes: `flowboard-mvp-foundation`, `add-task-dnd-interaction`, `add-board-management-basics`, `add-task-priority-and-due-date`, `add-app-foundation-react-ts-vite-vitest`.
