# Build Checklist

## Phase 0: Repo Scaffolding
- [ ] Convert from CRA single-app to npm workspaces monorepo
- [ ] Set up `packages/client`, `packages/server`, `packages/hocuspocus`, `packages/shared`
- [ ] Root `package.json` with workspaces config
- [ ] Root `npm run dev` using concurrently to start all 3 processes
- [ ] Root `npm run typecheck` across all packages
- [ ] Shared types package wired up

## Phase 1: Server (NestJS + Prisma + SQLite)
- [ ] NestJS project scaffold (main.ts, app.module.ts)
- [ ] Prisma setup with SQLite
- [ ] Schema: `users` table (id, name, avatar_url, role)
- [ ] Schema: `docs` table (id, title, content JSON, ydoc binary, timestamps, created_by, updated_by)
- [ ] PrismaService singleton
- [ ] DocsModule — controller + service
  - [ ] GET /api/docs (list)
  - [ ] GET /api/docs/:id (get)
  - [ ] POST /api/docs (create)
  - [ ] PUT /api/docs/:id (update)
  - [ ] DELETE /api/docs/:id (delete)
  - [ ] GET /api/docs/:id/ydoc (get Yjs state)
  - [ ] PUT /api/docs/:id/ydoc (save Yjs state)
- [ ] UsersModule — controller + service
  - [ ] GET /api/users (list)
- [ ] Seed script (4 users + 5–10 docs with real content)
- [ ] CORS configured for client origin
- [ ] 1–2 example tests (docs controller)

## Phase 2: Hocuspocus
- [ ] @hocuspocus/server setup on :3002
- [ ] Custom persistence extension
  - [ ] onLoadDocument → GET server/api/docs/:id/ydoc
  - [ ] onChange → debounced PUT server/api/docs/:id/ydoc
- [ ] WebSocket connection working from client
- [ ] Graceful shutdown

## Phase 3: Client (Next.js)
- [ ] Next.js project with pages router
- [ ] Chakra UI v2 provider + theme (migrate existing gamma theme)
- [ ] Layout component (nav bar, user context)
- [ ] UserPicker — session picker modal on load, sets context/cookie
- [ ] API client helpers (fetch wrappers for server endpoints)

### Dashboard (`/`)
- [ ] Doc list fetched from API
- [ ] Doc cards (title, last edited, last edited by avatar)
- [ ] "New Document" button → POST + navigate
- [ ] Delete document with confirmation modal
- [ ] Loading state
- [ ] Empty state

### Editor Page (`/doc/[id]`)
- [ ] TipTap 3 editor setup
- [ ] Hocuspocus provider (WebSocket to :3002)
- [ ] FormattingMenu (heading, bold, italic, lists, clear)
- [ ] Sidebar shell with tabs ("Comments", "History", "Info")
- [ ] Stub tab components with empty state text
- [ ] Breadcrumb back to dashboard
- [ ] Editor extensions directory with example template

## Phase 4: Polish & DX
- [ ] `npm run seed` resets and seeds DB
- [ ] README with setup instructions
- [ ] CLAUDE.md with repo conventions (for candidates + their AI)
- [ ] Verify full flow: start → pick user → dashboard → create doc → edit → save → back to dashboard
- [ ] Error boundary at app level
- [ ] Loading states on route transitions

## Phase 5: Interview Stacks (build one fully, then expand)
- [ ] Pick first stack to build (A, B, or C)
- [ ] Write detailed requirements doc for chosen stack
- [ ] Build stub components for Layer 1
- [ ] Add any needed server modules/routes (empty)
- [ ] Test with interviewee agent — verify timing

## Phase 6: Validation
- [ ] Interviewee agent dry run — can it complete Layer 1 in ~15 min?
- [ ] Interviewee agent dry run — can it make progress on Layer 2 in ~25 min?
- [ ] Interviewee agent dry run — does Layer 3 require real product decisions?
- [ ] Adjust scope/difficulty based on dry run results
