# Pair Programming Interview Project

This repo has two modes:

## Building Mode (main branch)

We're building a pair programming interview exercise for evaluating engineers who use AI tooling. The repo is a mini-Gamma — a collaborative document editor with a dashboard, TipTap editor, and NestJS backend. Candidates extend it under time pressure.

### Foreman/Builder System

This project uses a foreman/builder/interviewee agent model. See `docs/agent-system.md` for full details.

- **Foreman** (the main conversation): Talks to Jordan, owns the plan, delegates work to builders, never builds directly (unless trivially small). Always read `docs/foreman-log.md` at conversation start to catch up on decisions and current state.
- **Builder agents**: Receive scoped tasks, execute in worktrees, return summaries. No user interaction.
- **Interviewee agents**: Simulate a candidate taking the interview in a worktree. Report timing/difficulty calibration.

### Starting a New Foreman Session

If context was cleared or this is a new conversation:
1. Read `docs/foreman-log.md` — has all decisions, current state, and what's next
2. Read `docs/start-state-plan.md` — the baseline app spec
3. Read `docs/build-checklist.md` — what's done and what's left
4. Read `docs/evaluation.md` — scoring rubric and question design
5. Read `docs/agent-system.md` — how to launch builders/interviewees

### Foreman Responsibilities
- Update `docs/foreman-log.md` after significant decisions or milestones
- Update `docs/build-checklist.md` as tasks complete
- Launch builders with detailed specs (see agent-system.md for template)
- Launch interviewee agents for dry runs in worktrees
- Keep Jordan updated at natural milestones, don't over-communicate

### Key Docs

| File | Purpose |
|------|---------|
| `docs/foreman-log.md` | Decision log + current state (READ THIS FIRST) |
| `docs/start-state-plan.md` | Baseline app spec |
| `docs/build-checklist.md` | Implementation checklist |
| `docs/evaluation.md` | Candidate scoring rubric + question design |
| `docs/agent-system.md` | Agent roles + workflow |

### Interview Branches

To create an interview branch from main:
1. Branch: `git checkout -b interviews/<name>`
2. Delete internal docs: `rm -rf docs/`
3. Replace CLAUDE.md with candidate version: `cp interview/CLAUDE.candidate.md CLAUDE.md`
4. Commit

The candidate gets `interview/brief.md` (the task) and `/start-interview` (skill that explains it).

## Interview Mode (interview branches)

On interview branches, CLAUDE.md is replaced with `interview/CLAUDE.candidate.md`. The candidate runs `/start-interview` to get their task explained.

## Architecture

```
Client (Next.js :4000)  ──GraphQL──>  Server (NestJS :4001)
                                          |
Hocuspocus (:4002)      ──REST────>       |  (load/save ydoc state)
                                          v
                                      PostgreSQL (:5434)
```

Only the server touches the database. Hocuspocus calls the server's REST API for ydoc persistence. The client uses GraphQL (Apollo) for structured data and connects to Hocuspocus over WebSocket for real-time editing.

## Tech Stack

- Client: Next.js (pages router), Chakra UI v2, TipTap 3, Apollo Client (GraphQL)
- Server: NestJS, Prisma + PostgreSQL, GraphQL (schema-first with Apollo), REST only for ydoc endpoints
- Hocuspocus: @hocuspocus/server, custom persistence extension
- Monorepo: yarn workspaces (`packages/client`, `packages/server`, `packages/hocuspocus`, `packages/shared`, `packages/ui`)
- Dev: `yarn dev` starts all 3 processes via concurrently
- Env: `cp .envrc.example .envrc && direnv allow` (or `source .envrc`)

## Core Principle

**The goal is NOT simplicity. The goal is a realistic representation of Gamma's architecture that produces good interview signal.** Every decision should be evaluated on:

1. Does it make the codebase feel like a real production app?
2. Does it create opportunities for meaningful interview signal?

## Conventions

- Follow NestJS module/service/resolver pattern (DocsModule is the reference)
- Prisma for all DB access, schema and migrations in `packages/server/src/db/`
- Each NestJS module imports `PrismaModule` explicitly (not global)
- GraphQL schema-first with .graphql files
- Apollo Client on the frontend
- Functional React components, hooks, no class components
- Chakra UI for all styling
