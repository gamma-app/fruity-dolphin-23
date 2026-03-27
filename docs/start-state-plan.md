# Pair Programming Interview — Start State Plan

## Philosophy

The repo should feel like joining a real codebase on day 2. Dashboard works, editor works, persistence works. The candidate's job is to **extend**, not build from scratch. AI handles boilerplate easily — we want to test navigation, product thinking, and integration into existing patterns.

The baseline is **not the interview**. It's just a real app. Interview scenarios are layered on top as separate prompts. The baseline should be complex enough that candidates must orient before they can build — wide (many files, multiple packages, clear patterns) but shallow (each module is small).

See also:
- `evaluation.md` — scoring rubric, what makes a good question, scorecard
- `build-checklist.md` — implementation tracking
- `agent-system.md` — how we build this (foreman, builders, interviewee agents)

## Architecture

```
Client (Next.js :3000)  ──REST──►  Server (NestJS :3001 + Prisma + SQLite)
                                        ▲
Hocuspocus (:3002)      ──HTTP──►       │  (load/save Yjs doc state)
  (Yjs WebSocket sync)                  │
        ▲                               │
Client (TipTap) ──WebSocket────────────►│
```

**Key constraint**: Only the server touches the DB. Hocuspocus calls back to the server API for persistence — mirrors Gamma's architecture where Hocuspocus calls the GraphQL API.

Everything runs locally with `npm run dev` (concurrently). SQLite file at `packages/server/dev.db`. No Docker, no Redis, no external services.

## User Identity

No auth. On first load, a session picker modal: "Who are you?" with 3–4 pre-seeded users (name + avatar). Sets a cookie/context. Enables multi-user testing by opening two tabs as different users.

Seeded users:
- Jordan (staff eng)
- Alex (designer)
- Sam (PM)
- Riley (eng)

## Tech Stack (Resolved)

Mirrors Gamma's architecture, simplified for zero-config local dev.

| Layer | Gamma | Interview Repo | Notes |
|-------|-------|----------------|-------|
| Client framework | Next.js 15 (pages router) | Next.js (pages router) | Same pattern |
| UI | Chakra UI v2 | Chakra UI v2 | Same |
| Editor | TipTap 3.10 | TipTap 3 | Upgrade from current v2 |
| State | Redux + React Query + Zustand | Apollo Client cache + local state | Simplified — no Redux/Zustand |
| Server framework | NestJS 11 | NestJS (latest) | Module/service/resolver pattern |
| API style | GraphQL (Apollo) | GraphQL (Apollo), schema-first | Same pattern — .graphql files + resolvers |
| ORM | Prisma + Postgres | Prisma + SQLite | Same schema syntax, zero config |
| Realtime | Hocuspocus 2.15 + Redis + Kafka | Hocuspocus 2.15, in-memory | No Redis/Kafka needed locally |
| Monorepo | Yarn workspaces | npm workspaces | Same concept |

## Baseline Complexity Budget

The baseline needs to be **wide but shallow**. Lots of files, clear patterns, multiple modules — but each module is small. The complexity is in navigation and pattern-matching, not in any single file being hard.

| Signal we want | How the baseline creates it |
|----------------|----------------------------|
| Can they orient in unfamiliar code? | 30+ files across 4 packages, NestJS modules, Next.js pages |
| Can they follow existing patterns? | DocsModule is the reference — can they replicate it for new features? |
| Can they trace data flow? | Client → Server → DB, Client → Hocuspocus → Server → DB |
| Do they read before writing? | Patterns aren't obvious without reading (NestJS decorators, Prisma schema) |

## Starting State — What's Working

### Dashboard (`/`)
- Doc grid with cards (similar to Gamma's dashboard)
- Each card: title, preview snippet, last edited timestamp, last edited by (avatar)
- "New Document" button → creates doc via API, navigates to editor
- Delete with confirmation modal
- Sort by recent (default)
- Loading skeleton state
- Empty state for new users
- Responsive grid layout

### Editor Page (`/doc/:id`)
- TipTap 3 editor loading content via Hocuspocus (which loads from server API)
- Formatting toolbar: headings (h1-h3), bold, italic, strikethrough, bullet list, ordered list, code block, link, clear formatting
- **Auto-save wired** — Hocuspocus onChange calls server API, with save indicator in nav ("Saving..." → "Saved ✓")
- Sidebar shell with tabs ("Comments", "History", "Info") — tabs render empty state placeholders
- Breadcrumb back to dashboard
- Doc title editable inline (updates via API)
- Collaborative editing works — open two tabs, see changes sync

### Members Page (`/members`)
- Lists all seeded users with name, avatar, role
- Simple table/list — gives candidates a third surface to navigate
- Shows "current user" indicator

### Server (NestJS)
- `DocsModule` — full CRUD, the **reference implementation** candidates should study
  - `GET /api/docs` — list all docs (with user joins for avatars)
  - `GET /api/docs/:id` — get single doc
  - `POST /api/docs` — create doc
  - `PUT /api/docs/:id` — update doc (content, title)
  - `DELETE /api/docs/:id` — delete doc
  - `GET /api/docs/:id/ydoc` — get Yjs state (for Hocuspocus)
  - `PUT /api/docs/:id/ydoc` — save Yjs state (for Hocuspocus)
- `UsersModule` — list + get users
  - `GET /api/users` — list all users
  - `GET /api/users/:id` — get single user
- Additional feature modules left empty for candidate to add
- Validation via class-validator on DTOs (matching Gamma's NestJS patterns)

### Database (Prisma + SQLite)
- `users` table: id, name, avatar_url, role, created_at
- `docs` table: id, title, content (JSON), ydoc (Bytes), created_at, updated_at, created_by_id, updated_by_id
- Foreign keys: docs.created_by_id → users.id, docs.updated_by_id → users.id
- Seeded with 4 users + 5–10 docs with real-looking content

### Hocuspocus
- Standalone process on :3002
- Custom persistence extension calls server API to load/save Yjs state
- Debounced save (onChange) — not on every keystroke
- Connected to TipTap editor via HocuspocusProvider
- No presence UI yet (candidate could add)
- Graceful shutdown

### Layout & Navigation
- Top nav: app logo/name, nav links (Dashboard, Members), save indicator (on editor page), current user avatar
- User picker modal — appears on first visit or via avatar click, stores selection in cookie
- Next.js pages router with consistent layout wrapper
- Loading states on route transitions
- Error boundary at app level
- Toast notifications for actions (doc created, doc deleted)

## Starting State — What's Intentionally Stub/Empty

### Sidebar
- Tab structure exists (e.g., "Comments", "History", "Info")
- Tabs render empty state placeholder text
- Component files exist with props typed but no implementation

### Editor Extensions
- StarterKit + Link installed
- No custom marks or nodes beyond defaults
- Extension directory exists with an example/template file showing how to add one

### Server Modules
- Empty module directories for features candidates will build
- Pattern is clear from DocsModule — candidate follows the same structure

### Tests
- Test infrastructure set up (Jest, matching Gamma)
- 1–2 example tests showing patterns (e.g., test for docs controller)
- No feature tests — candidate writes these

## Seed Data

Docs should tell a story — like internal docs for a fictional product ("Acme Notes" or similar):

1. "Product Roadmap Q1" — headings, lists, some bold text
2. "API Design Principles" — technical content with code-like formatting
3. "Meeting Notes: Kickoff" — casual tone, action items
4. "Brand Guidelines" — short, with specific terminology
5. "Onboarding Checklist" — numbered list, links

## Developer Experience

### Single command start
```bash
npm run dev  # starts server + hocuspocus + client concurrently
```

### Other commands
```bash
npm run seed         # reset + seed the database
npm run test         # run tests
npm run typecheck    # tsc --noEmit across all packages
```

### Project structure
```
/
├── packages/
│   ├── client/                        # Next.js frontend
│   │   ├── src/
│   │   │   ├── pages/                 # Next.js pages router
│   │   │   │   ├── index.tsx          # Dashboard — WORKING
│   │   │   │   └── doc/[id].tsx       # Editor page — WORKING
│   │   │   ├── components/
│   │   │   │   ├── Dashboard/         # Doc list, create, delete — WORKING
│   │   │   │   ├── Editor/
│   │   │   │   │   ├── Editor.tsx     # TipTap wrapper — WORKING
│   │   │   │   │   ├── FormattingMenu.tsx — WORKING
│   │   │   │   │   ├── Sidebar/
│   │   │   │   │   │   ├── index.tsx        # Tab container — WORKING
│   │   │   │   │   │   ├── CommentsTab.tsx  # STUB
│   │   │   │   │   │   ├── HistoryTab.tsx   # STUB
│   │   │   │   │   │   └── InfoTab.tsx      # STUB
│   │   │   │   │   └── extensions/
│   │   │   │   │       └── example.ts       # Template for custom extensions
│   │   │   │   ├── Layout/            # Nav, user picker — WORKING
│   │   │   │   └── UserPicker/        # Session picker modal — WORKING
│   │   │   ├── hooks/
│   │   │   ├── api/                   # API client (fetch wrappers)
│   │   │   └── theme/                 # Chakra theme
│   │   └── package.json
│   ├── server/                        # NestJS API
│   │   ├── src/
│   │   │   ├── main.ts                # Entry point
│   │   │   ├── app.module.ts          # Root module
│   │   │   ├── docs/
│   │   │   │   ├── docs.module.ts     # WORKING
│   │   │   │   ├── docs.service.ts    # WORKING
│   │   │   │   └── docs.controller.ts # WORKING
│   │   │   ├── users/
│   │   │   │   ├── users.module.ts    # WORKING
│   │   │   │   ├── users.service.ts   # WORKING
│   │   │   │   └── users.controller.ts # WORKING
│   │   │   └── prisma/
│   │   │       ├── schema.prisma      # DB schema
│   │   │       ├── seed.ts            # Seed script
│   │   │       └── prisma.service.ts  # Prisma client singleton
│   │   ├── dev.db                     # SQLite database file
│   │   └── package.json
│   ├── hocuspocus/                    # Hocuspocus WebSocket server
│   │   ├── src/
│   │   │   ├── index.ts              # Server entry — WORKING
│   │   │   └── persistence.ts        # Custom extension, calls server API — WORKING
│   │   └── package.json
│   └── shared/                        # Shared types
│       ├── types.ts
│       └── package.json
├── package.json                       # Workspace root + dev script
└── docs/                              # Planning docs
```

## Interview Stack Options

Three interchangeable stacks, each with 3 layers. Candidate gets one randomly.

### Stack A: "Notion-like Blocks"
1. Draggable block editor, block type conversion
2. Embed blocks via slash commands + oEmbed proxy
3. Templates — save as template, create from template, placeholder fields

### Stack B: "Google Docs Review Flow"
1. Suggestion mode — track insertions/deletions as marks
2. Accept/reject workflow, overlapping suggestions
3. Multi-reviewer permissions, per-reviewer colors

### Stack C: "Knowledge Base"
1. Wiki-style `[[` linking, backlinks, hover preview
2. Auto-generated TOC, document outline
3. Full-text search across docs, find-and-replace

## CLAUDE.md Strategy

We should include a CLAUDE.md in the repo. It serves two purposes:
1. **Tests whether candidates read it** — do they notice it? do they configure their AI with it?
2. **Levels the playing field** — gives everyone the same codebase context regardless of their AI tool

Contents should include:
- Project structure overview
- How to run dev/test/seed
- NestJS module pattern (point to DocsModule as reference)
- Prisma workflow (generate, migrate, seed)
- "If you're adding a new feature, follow the DocsModule pattern"

What it should NOT include:
- Answers to interview questions
- Hints about what to build
- Architecture decisions the candidate should make themselves

## Remaining Open Questions

- Should sidebar tabs be pre-labeled per stack, or generic?
- Time split: strict per-layer or free allocation?
- Which stack to build first? (Build one fully, then expand to others?)
- How much does the app need to visually resemble Gamma? Just the color scheme, or layout patterns too?
- Do we want a "workspace" concept (like Gamma) or just a flat list of docs?
