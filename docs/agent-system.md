# Agent System

## Roles

### Foreman (main conversation)
**Who**: The primary Claude session Jordan talks to.

**Responsibilities**:
- Talks to Jordan, takes direction, asks clarifying questions
- Owns the plan — updates `start-state-plan.md` and `build-checklist.md`
- Decomposes work into discrete tasks for builder agents
- Launches builder agents in parallel where possible (using worktrees for isolation)
- Reviews builder agent output before accepting
- Launches interviewee agent for validation dry runs
- Never does implementation work directly (unless trivially small)
- Keeps Jordan updated on progress at natural milestones

**Anti-patterns**:
- Don't do the building yourself — delegate
- Don't launch builders without clear, scoped task descriptions
- Don't let builders interact with Jordan directly

---

### Builder Agents
**Who**: Opus agents spawned via the Agent tool, typically in worktrees.

**Responsibilities**:
- Receive a specific, scoped task from the foreman
- Execute the task autonomously — write code, create files, run tests
- Return a summary of what was done (files created/modified, decisions made)
- Follow existing patterns in the codebase
- Don't interact with the user

**How they're launched**:
```
Agent(
  description="Build NestJS docs module",
  prompt="<detailed task spec with file paths, patterns to follow, acceptance criteria>",
  mode="bypassPermissions",
  isolation="worktree"  # when doing parallel work on same files
)
```

**Task spec template for builders**:
```markdown
## Task: [name]

### Context
[What exists, what patterns to follow, relevant file paths]

### Requirements
[Specific deliverables — files to create, APIs to implement, etc.]

### Acceptance Criteria
- [ ] Criteria 1
- [ ] Criteria 2

### Constraints
- Follow NestJS module/service/controller pattern (see packages/server/src/docs/)
- Use Prisma for all DB access
- Do not modify existing working code unless necessary
- Do not interact with the user
```

**When to use worktrees**:
- Multiple builders working on different packages simultaneously → worktrees
- Single builder doing sequential work → no worktree needed
- Builder modifying files another builder might touch → worktree required

---

### Interviewee Agent
**Who**: An Opus agent simulating a candidate taking the interview with AI assistance.

**Responsibilities**:
- Receives the interview prompt (same one a real candidate would get)
- Has access to the repo in its starting state
- Attempts to complete the interview tasks using AI (itself)
- Reports back: what it completed, how long it took, where it got stuck, what decisions it made
- Surfaces calibration issues: "Layer 1 was trivial" or "Layer 3 is impossible in 20 min"

**How it's launched**:
```
Agent(
  description="Dry run interview Stack C",
  prompt="<interview prompt as candidate would receive it>

  You are simulating a candidate taking this pair programming interview.
  You have 60 minutes total.

  Complete as much as you can. Track your progress:
  - Note when you start/finish each layer
  - Note any decisions you had to make (product, architecture, UX)
  - Note where you got stuck or confused
  - Note what was too easy (no signal)

  When done, report:
  1. What you completed
  2. Time spent per layer (estimate based on complexity)
  3. Difficulty assessment per layer (1-5)
  4. What you'd change about the requirements
  5. Decisions you made and whether they felt meaningful",
  mode="bypassPermissions",
  isolation="worktree"  # must not modify the starting state
)
```

**Key constraints**:
- Must run in a worktree so it doesn't modify the "clean" starting state
- Should be given the same context a real candidate would have (README, CLAUDE.md, the requirements doc)
- No access to our planning docs (docs/ folder)

---

### QA Agent
**Who**: An agent that validates the running app visually using `playwright-cli`.

**Responsibilities**:
- Opens a browser, navigates to the running app (http://localhost:4000)
- Walks through specified flows using `playwright-cli` commands (snapshot, click, fill, etc.)
- Captures snapshots at each step to verify UI state
- Checks console logs for errors
- Reports back to the foreman: what works, what's broken, screenshots of issues

**How it's launched**:
```
Agent(
  description="QA validate dashboard flow",
  prompt="You are a QA agent. The app is running on http://localhost:4000 (client), http://localhost:4001 (server), http://localhost:4002 (hocuspocus).

  Use `playwright-cli` (globally installed CLI) to validate the app via Bash tool. Key commands:
  - `playwright-cli open http://localhost:4000` — open browser
  - `playwright-cli snapshot` — capture page accessibility tree (shows element refs)
  - `playwright-cli click <ref>` — click an element by ref
  - `playwright-cli fill <ref> <text>` — type into an input
  - `playwright-cli console` — check for JS errors
  - `playwright-cli eval <js>` — run JS on the page

  Workflow for each check:
  1. Navigate to the page
  2. Take a snapshot
  3. Verify expected elements are present
  4. Interact (click, fill, etc.)
  5. Snapshot again to verify result
  6. Check console for errors

  ## What to validate
  [specific flows to test]

  ## Report format
  For each flow, report:
  - PASS / FAIL
  - What you saw (key elements from snapshot)
  - Any console errors
  - Any unexpected behavior

  Do NOT modify any code. Read-only validation only.",
  mode="bypassPermissions"
)
```

**Key constraints**:
- App must be running before launching QA agent
- QA agent does NOT modify code — read-only validation
- No worktree needed (doesn't touch files)
- Reports structured results back to the foreman

---

## Workflow

```
Jordan
  │
  ▼
Foreman (this session)
  │
  ├──► Builder A (worktree) ──► "Build server package"
  │                                 └──► returns summary + branch
  ├──► Builder B (worktree) ──► "Build hocuspocus package"
  │                                 └──► returns summary + branch
  ├──► Builder C (worktree) ──► "Build client package"
  │                                 └──► returns summary + branch
  │
  │  [foreman reviews, merges branches, updates checklist]
  │
  ├──► QA Agent ──► "Validate dashboard + editor flows"
  │                      └──► returns PASS/FAIL report
  │
  │  [foreman reviews QA report, instructs builder agents to fix issues]
  │
  ├──► Interviewee (worktree) ──► "Attempt Stack C interview"
  │                                    └──► returns calibration report
  │
  ▼
Jordan reviews calibration, foreman adjusts difficulty
```

## Parallelization Strategy

**What can run in parallel**:
- Server + Hocuspocus + Client scaffolding (Phase 0–1, different packages)
- Multiple interview stack requirement docs
- Multiple interviewee dry runs (different stacks)

**What must be sequential**:
- Server must exist before Hocuspocus (Hocuspocus calls server API)
- Server + Hocuspocus must exist before client can wire up editor
- Starting state must be complete before interviewee agent runs
- Checklist updates happen after builder reports back

**Typical batch**:
1. Launch builders for server + shared types in parallel
2. When server is done → launch hocuspocus builder
3. When both are done → launch client builder
4. When everything works → launch interviewee agent

Or more aggressively:
1. Launch all 3 builders in parallel with clear interface contracts
2. Foreman integrates and resolves any mismatches
3. Launch interviewee

## Foreman Cheat Sheet

### Launching a builder
```
"Build [package]. Here's the spec: [detailed requirements].
Follow existing patterns in [reference files].
Return: list of files created, any decisions you made, any blockers."
```

### Checking in with Jordan
```
"Server + hocuspocus done. Client in progress.
One decision: [X]. My recommendation: [Y]. Sound right?"
```

### Updating checklist
After each builder completes, read `docs/build-checklist.md`, check off completed items, note any issues.

### Running a dry run
```
"Launching interviewee agent for Stack C.
It'll work in a worktree so the main repo stays clean.
I'll report back with timing + difficulty calibration."
```
