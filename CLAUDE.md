# Pair Programming Interview Project

## What This Is

We're building a pair programming interview exercise for evaluating engineers who use AI tooling. The repo will be a mini-Gamma (our product) — a collaborative document editor with a dashboard, TipTap editor, and NestJS backend. Candidates extend it under time pressure.

## Agent System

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

## Architecture

```
Client (Next.js :3000)  ──REST──►  Server (NestJS :3001 + Prisma + SQLite)
                                        ▲
Hocuspocus (:3002)      ──HTTP──►       │  (load/save Yjs doc state)
```

Only the server touches the DB. Hocuspocus calls server API for persistence. Mirrors Gamma's architecture.

## Tech Stack

- Client: Next.js (pages router), Chakra UI v2, TipTap 3, Apollo Client (GraphQL)
- Server: NestJS, Prisma + SQLite, GraphQL (schema-first with Apollo), REST only for ydoc endpoints
- Hocuspocus: @hocuspocus/server, custom persistence extension
- Monorepo: npm workspaces (`packages/client`, `packages/server`, `packages/hocuspocus`, `packages/shared`)
- Dev: `npm run dev` starts all 3 processes via concurrently

## Key Docs

| File | Purpose |
|------|---------|
| `docs/foreman-log.md` | Decision log + current state (READ THIS FIRST) |
| `docs/start-state-plan.md` | Baseline app spec |
| `docs/build-checklist.md` | Implementation checklist |
| `docs/evaluation.md` | Candidate scoring rubric + question design |
| `docs/agent-system.md` | Agent roles + workflow |

## Core Principle

**The goal is NOT simplicity. The goal is a realistic representation of Gamma's architecture that produces good interview signal.** Every decision about what to include/exclude should be evaluated on two axes:

1. Does it make the codebase feel like a real production app the candidate would work in?
2. Does it create opportunities for meaningful interview signal?

"Simpler" is not better. The baseline should have real complexity — multiple packages, real data flow patterns (GraphQL, Hocuspocus/Yjs, NestJS modules), real architectural decisions baked in. If something exists in Gamma and tests whether a candidate can navigate real infrastructure, include it.

## Conventions

- Follow NestJS module/service/resolver pattern (DocsModule is the reference)
- Prisma for all DB access, only in the server package
- GraphQL schema-first with .graphql files (matches Gamma)
- Apollo Client on the frontend (matches Gamma)
- Functional React components, hooks, no class components
- Chakra UI for all styling
