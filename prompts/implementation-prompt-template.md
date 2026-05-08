# Generic Prompt Template — OpenSpec Fast Forward Apply

Use this template to generate an implementation prompt for any `<change_slug>`.
Keep placeholders and replace only project-specific values.

---

You are implementing OpenSpec change: `<change_slug>` in Fast Forward mode.

Inputs (fill before running):

- Root: `<repo_root>`
- Change path: `openspec/changes/<change_slug>/`
- Agents path: `.claude/agents`
- Optional model lock (if needed by environment): `<model_name_or_leave_unset>`

Agent Teams preflight (required):

- Create an Agent Teams with exactly 3 teammates and these roles:
  1. Frontend Engineer
  2. QA Engineer
  3. Reviewer
- Reuse existing agent definitions from `.claude/agents` (do not recreate agents).
- Lead coordinates through the shared task list; teammates own execution.
- If lead starts implementing directly, stop and re-delegate to teammates.
- If model lock is required, apply the same model to all 3 teammates.

Repository context:

- Root: `<repo_root>`
- Change path: `openspec/changes/<change_slug>/`
- You MUST implement exactly what is defined in this change directory.
- You MUST follow `AGENTS.md` and repository conventions.

Execution protocol (strict):

- Work one unchecked task at a time from `openspec/changes/<change_slug>/tasks.md`.
- A task can be marked done only if both conditions are true:
  - product code change(s) under `src/**`
  - related test change(s)
- Docs/spec-only updates are never sufficient to complete an implementation task.
- No scope creep. No extra features.
- If ambiguity exists, ask once, then proceed with best deterministic interpretation.

Per-task flow (mandatory):

1. FE explains a short implementation plan.
2. QA defines/updates tests at the smallest valid level first (Vitest unit/integration).
3. FE implements minimal deterministic code.
4. QA runs targeted tests first, then broader relevant suite if needed, and reports pass/fail evidence.
5. Reviewer validates compliance against proposal/spec/design/tasks + `AGENTS.md`.
6. Only then mark the task completed `[x]` in `tasks.md`.

Testing policy:

- Prefer smallest reliable scope first.
- Use E2E only when the scenario requires browser-level flow.
- If the change defines mandatory baseline E2E, run and report all required baseline flows before READY.
- If any targeted test fails, do not mark the task complete.

Validation gates (before final verdict):

- Run `openspec validate <change_slug>` and report result.
- Run all targeted tests touched by the task(s).
- Run broader relevant suite when risk is cross-cutting.
- Reviewer must provide a binary verdict: READY or NOT READY for archive.

Required final output:

- Completed tasks list (with evidence)
- Pending tasks list
- Requirement -> scenario -> test traceability summary
- Changed files summary grouped by product code, tests, and docs
- Validation log: commands executed + results (including `openspec validate <change_slug>` and test runs)
- Reviewer verdict: READY / NOT READY for archive

Team shutdown (required):

- After all tasks are reported, shut down teammates and clean up the team.
