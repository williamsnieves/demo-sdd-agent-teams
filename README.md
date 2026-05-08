# FlowBoard — OpenSpec Demo

A Kanban MVP built end-to-end with **spec-driven development** using [OpenSpec](https://openspec.dev) and [Claude Code](https://claude.ai/code) agent teams. This repo demonstrates how to go from zero to a fully implemented, tested, and validated application using a structured spec-first workflow.

---

## What Was Built

**FlowBoard** is a local-first Kanban board app (React 19 + TypeScript + Vite + Zustand + Tailwind CSS) implemented across 6 OpenSpec changes:

| Change | What it adds |
|---|---|
| `flowboard-mvp-foundation` | Board/column/task CRUD, persistence, reorder |
| `add-task-dnd-interaction` | Native HTML5 drag-and-drop between columns |
| `add-board-management-basics` | Board rename and delete |
| `add-task-priority-and-due-date` | Priority badge, due date field on tasks |
| `add-app-foundation-react-ts-vite-vitest` | `AGENTS.md`, AAA test compliance audit |
| `add-mvp-quality-gates-and-dod` | DoD, quality gate sequence, traceability rule |

**Final result:** 230 Vitest tests passing, 1 Playwright E2E test, zero lint errors, all changes archived.

---

## How to Replicate from Scratch

### Prerequisites

- [Claude Code](https://claude.ai/code) installed and authenticated
- [OpenSpec CLI](https://openspec.dev) installed (`npm install -g openspec`)
- [tmux](https://github.com/tmux/tmux/wiki/Installing) installed
- Node.js 20+

---

### Step 1 — Initialize OpenSpec

In your project root, run:

```bash
openspec init
```

This creates the `openspec/` directory structure and a `.claude/` folder that Claude Code uses for agent configuration.

---

### Step 2 — Install tmux and create a session

Claude Code uses tmux to run agent teams in parallel panes. Create a named session before launching Claude Code:

```bash
tmux new-session -s claude-work
```

Open Claude Code inside this tmux session. Agent teams will spawn into split panes automatically.

---

### Step 3 — Copy agent definitions and settings into `.claude/`

The `claude-config/` directory in this repo contains the agent definitions and settings that power the 3-agent implementation teams:

```
claude-config/
  agents/
    frontend-engineer.md   # FE agent — implements product code
    qa-engineer.md         # QA agent — writes TDD tests first
    reviewer.md            # Reviewer agent — gates each task group
  settings.json
  settings.local.json
```

Copy these into `.claude/` (created by `openspec init`):

```bash
cp -r claude-config/agents .claude/
cp claude-config/settings.json .claude/
cp claude-config/settings.local.json .claude/
```

> **Important:** Do not rename or modify the agent files — they are referenced by name in the implementation prompts.

---

### Step 4 — Verify Claude Code configuration

Before running any implementation, confirm your `.claude/settings.json` (or `settings.local.json`) contains:

```json
{
  "env": {
    "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1"
  },
  "preferences": {
    "tmuxSplitPanes": true
  }
}
```

- `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS: "1"` enables the multi-agent team feature
- `tmuxSplitPanes: true` tells Claude Code to open agent panes in tmux splits

Without these, agent teams will not spawn correctly.

---

### Step 5 — Create specs

Specs were created using two OpenSpec modes:

#### Exploratory mode (first spec only)

Used for the first change to interactively shape requirements:

```
/opsx:new flowboard-mvp-foundation
/opsx:explore flowboard-mvp-foundation
/opsx:continue flowboard-mvp-foundation
```

See `prompts/kick-off-openspec_metaprompt.md` and `prompts/openspec-step-by-step-guide.md` for the full prompts used.

#### Fast Forward mode (all remaining specs)

Once the workflow was established, remaining specs were created in one shot:

```
/opsx:propose <change-name>
```

This generates `proposal.md`, `design.md`, `specs/**/*.md`, and `tasks.md` in a single step.

**Validate after each spec before implementing:**

```bash
openspec validate <change-name> --json
# Expected: { "valid": true, "issues": [] }
```

---

### Step 6 — Implement specs with agent teams

Each spec was implemented using a **3-agent team** (Frontend Engineer, QA Engineer, Reviewer) following a strict TDD-first protocol.

Use the template in `prompts/implementation-prompt-template.md` as your prompt to Claude Code when starting each implementation. Fill in the `<change_slug>` and `<repo_root>` placeholders.

**The implementation flow per task group:**

1. **FE** explains a short plan
2. **QA** writes RED tests first (before any implementation)
3. **FE** implements minimal code to make tests GREEN
4. **QA** runs the full suite and reports pass/fail
5. **Reviewer** validates against spec + `AGENTS.md` + issues APPROVED or BLOCKED
6. Move to the next task group only after APPROVED

**Quality gates before Reviewer issues READY:**

```bash
npm run lint                                          # gate 1 — exit 0, zero errors
npm run test -- --run                                 # gate 2 — all tests passing
openspec validate <change-name> --json               # gate 3 — valid: true, issues: []
```

---

### Step 7 — Archive completed changes

Once the Reviewer issues READY, archive the change to update the main specs:

```bash
openspec archive <change-name> -y
```

Repeat for each change in dependency order.

---

## Project Structure

```
demo-openspec/
  flowboard/              # The application (React + TS + Vite)
    src/
      types/              # Shared TypeScript types and constants
      store/              # Zustand stores
      components/         # React components (board, task, layout, modals, sidebar)
      setupTests.ts
    e2e/                  # Playwright E2E tests
    AGENTS.md             # Agent guidelines, DoD, quality gates, conventions
  openspec/
    changes/              # Active changes (specs + tasks)
    archives/             # Completed and archived changes
    specs/                # Living main spec (updated on each archive)
  claude-config/          # Agent definitions and Claude Code settings to copy into .claude/
  prompts/                # Kick-off prompts, step-by-step guide, implementation template
  docs/                   # Additional documentation
```

---

## Key Files

| File | Purpose |
|---|---|
| `flowboard/AGENTS.md` | Binding conventions for all agents: TDD mandate, AAA pattern, DoD, quality gates |
| `prompts/implementation-prompt-template.md` | Template to paste when starting each spec implementation |
| `prompts/kick-off-openspec_metaprompt.md` | Kick-off prompt for exploratory spec creation |
| `prompts/openspec-step-by-step-guide.md` | Step-by-step guide for the full OpenSpec workflow |
| `claude-config/agents/*.md` | Agent role definitions (Frontend Engineer, QA, Reviewer) |
| `claude-config/settings.json` | Claude Code settings (agent teams + tmux panes enabled) |
