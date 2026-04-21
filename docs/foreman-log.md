# Foreman Log

## 2026-03-24: Project Kickoff

### Context
Jordan wants to rebuild the pair programming interview exercise. The old version was a simple TipTap editor with a highlights feature — AI completed it in ~3 minutes. Need something that takes ~1 hour with AI and tests real engineering judgment, not just code generation.

### Key Decisions Made

**1. Architecture mirrors Gamma (simplified)**
- Explored Gamma's `packages/server`, `packages/client`, `packages/hocuspocus` via Opus agents
- Gamma: NestJS + Prisma/Postgres + GraphQL + Hocuspocus + Redis + Kafka
- Interview repo: NestJS + Prisma/SQLite + REST + Hocuspocus, no Redis/Kafka
- Key constraint: only server touches DB, Hocuspocus calls server API for persistence (same as Gamma's GammaPersistence extension)

**2. Baseline app is NOT the interview**
- Build a fully working mini-Gamma first (dashboard, editor, members page, user picker)
- Interview scenarios are layered on top as separate prompts
- Baseline should be "wide but shallow" — many files/modules, each small. Complexity is in navigation, not in any single file.

**3. Three interview stacks proposed (not yet built)**
- Stack A: "Notion-like Blocks" (drag, embeds, templates)
- Stack B: "Google Docs Review Flow" (suggestions, accept/reject, multi-reviewer)
- Stack C: "Knowledge Base" (wiki linking, TOC, full-text search)
- Each has 3 layers: specced → partially specced → open-ended

**4. Three-layer interview structure**
- Layer 1 (~15 min): Detailed spec, stubs provided. Tests speed + pattern-following.
- Layer 2 (~25 min): Partial spec ("what" not "how"), minimal stubs. Tests product thinking.
- Layer 3 (~20 min): Just a goal. Tests ambiguity tolerance, prioritization, system design.

**5. Evaluation is over-the-shoulder (live)**
- 5 dimensions: Orientation, AI Collaboration, Technical Execution, Product Thinking, Prioritization
- Question quality rubric: must force decisions, have observable tradeoffs, cross multiple layers, have a "good enough → great" spectrum, resist pure-AI solutions
- See `docs/evaluation.md` for full framework

**6. No real auth**
- User picker modal on first load (pick from 4 seeded users)
- Cookie/context-based — no login flow
- Enables multi-user testing (two tabs, different users)

**7. SQLite is sufficient**
- No Redis needed (single Hocuspocus instance, in-memory state)
- No Kafka needed (direct calls, EventEmitter if needed)
- Prisma supports SQLite natively, zero config

**8. Agent system for building**
- Foreman (main conversation): plans, delegates, reviews
- Builder agents: scoped tasks, worktrees, no user interaction
- Interviewee agents: dry-run the interview in worktrees, report calibration
- See `docs/agent-system.md`

### 2026-03-24: Dashboard + Editor Spec Decisions

Jordan provided Gamma screenshots. Key decisions locked:

**Editor:**
- No fixed toolbar — **bubble menu on text selection** (TipTap BubbleMenu)
- Bubble menu items (subset): Normal text dropdown, B/I/S/code, link, lists, indent
- No slash menu in baseline (can add later)
- Doc title: inline editable in top bar, manual only
- Save indicator: subtle "Saved" / "Saving..." dot in top bar
- Right sidebar: **resizable panel** (same drawer system as Gamma)
- Left panel: **document outline** from headings (not thumbnail filmstrip, not full TOC — just heading-based navigator)
- No comment button in bubble menu for baseline

**Dashboard:**
- Simplified left sidebar nav (Dashboard + Members links, no folders)
- Doc cards: colored placeholder header (no real thumbnail), title, relative timestamp, avatar, overflow menu
- Filter tabs: All, Recent, Created by you (no Favorites)
- Grid/List toggle (persisted to localStorage)
- "New Document" button → creates untitled doc, navigates to editor (no template picker)
- Card overflow menu: Rename + Delete only
- No sort control, no search, no folders, no pagination

**Architecture change — GraphQL:**
- Jordan requested switching from REST to GraphQL to better mimic Gamma
- Server: NestJS + `@nestjs/graphql` + Apollo Server (schema-first with .graphql files)
- Client: `@apollo/client` (replaces React Query entirely)
- REST kept only for Hocuspocus ydoc endpoints (binary data)
- No React Query anywhere

### Current State
- Detailed specs written in `docs/specs/` (dashboard, editor, server, hocuspocus, client, shared)
- First builder agent launched for server + shared (building with REST — will need GraphQL refactor)
- Hocuspocus + client builders pending

### What's Next
- Server builder finishes → refactor to GraphQL or relaunch
- Launch hocuspocus builder
- Launch client builder
- Integrate all packages, verify `npm run dev` works end-to-end

### 2026-03-24: Builder Progress

**Server builder (v2) — DONE:**
- Converted to GraphQL resolvers (docs, users) + REST controllers (ydoc, healthcheck)
- Hocuspocus package created with persistence extension
- Yarn workspaces set up
- Mixed transport: GraphQL for structured data, REST for binary/infra — intentional complexity

**Client builder — DONE:**
- 42 files created: full Next.js app
- Dashboard (grid/list, filters, create/delete/rename)
- Editor (TipTap + Hocuspocus/Yjs, bubble menu, resizable panels, outline)
- User picker, Apollo Client, Chakra theme
- Content flows through Hocuspocus, not direct API — matching Gamma's architecture

### 2026-03-24: Validation Strategy

- **NOT using Claude-in-Chrome** (Jordan: "it's terrible")
- **Using `@playwright/cli`** — Microsoft's AI-optimized browser automation CLI
  - Token-efficient: saves snapshots + element references to local files
  - Run via `npx @playwright/cli` against the running app
  - Use to visually validate each surface, interact with elements, verify flows
- **Playwright e2e tests** will ship as part of the baseline (candidates can run `yarn test:e2e`)
- Validation blocked on internet for `yarn install`

### 2026-03-25: App Running + Validation

**Install + boot:**
- Cleaned root package.json (removed old CRA deps)
- Fixed missing package versions, peer deps, nest-cli assets config, common.graphql DateTime scalar, ts-morph dep
- Added `resolutions` in root package.json to force single prosemirror-state version (was causing duplicate keyed plugin crash)
- All 3 services boot via `yarn dev`

**Validation via `@playwright/cli`:**
- Dashboard: renders all 7 seeded docs, user picker works, filter tabs work, grid view works
- Editor: TipTap renders with Hocuspocus WebSocket connected, top bar with editable title, outline panel, sidebar tabs (Comments/History/Info stubs)
- Hocuspocus logs confirm client connects (`Client connected to: doc-retro`)

**Fixes applied:**
- TipTap SSR: added `immediatelyRender: false` to useEditor
- TipTap v3 API: BubbleMenu import path, StarterKit `undoRedo` option, icon fix
- ProseMirror plugin conflict: root cause was duplicate prosemirror-state versions (1.3.4 from old CRA deps + 1.4.4 from tiptap). Fixed via yarn resolutions.

**Known issues remaining:**
- Seeded docs show empty editor content (ydoc column is null — seed data is in `content` JSON column but editor loads via Hocuspocus/ydoc). Need to either seed ydoc binary or add fallback content loading.
- Save indicator stuck on "Saving..." — need to verify useSaveStatus hook logic
- Apollo `uri` deprecation warning (cosmetic, should use HttpLink)
- Server EADDRINUSE if previous process not fully killed before restart

### 2026-03-25: Gamma UI + Card Structure + Editor Redesign

**UI Package:**
- Copied full `@gamma-app/ui` as `@interview/ui` (theme, all components, colors, FA icons)
- Client wired to use `themeWithRebrand` + `toastOptions` from `@interview/ui`
- Font Awesome registry auth via `.npmrc` (committed — low-risk, download-only token)
- PPMori font confirmed active

**Card-Based Document Structure:**
- Card + CardLayoutItem TipTap extensions with full Gamma attribute schema
- 5 layout presets (blank, left, right, top, behind) with CSS Grid
- CardNodeView renders cards as white boxes on gray.50 background
- Server: CardsModule (GraphQL schema, resolver, service)
- Prisma schema: added titleCardId/titleCardHash to Doc model
- Document node enforces `cardBlock+` — all content must be inside cards
- New docs start with one empty card (Collaboration extension fallback)

**Seed Data:**
- All 7 docs have ydoc binary state (JSON → Yjs XmlFragment conversion)
- Verification: each doc confirmed correct card count (3-4 cards each)
- Fixed: removed conflicting `content` fallback that caused card duplication
- Fixed: PayloadTooLargeError — bumped body parser to 10mb

**Editor Redesign (matching Gamma):**
- TopBar: GammaLogoIconOnly (32x32, shadow) → chevron → editable title | Share, Present, menu, avatar
- Floating outline panel: bottom-left → vertically centered, glassmorphism, numbered card titles, 200px wide, open/close toggle
- Removed fixed sidebars + ResizablePanel — editor takes full width
- Editor content centered at 900px on gray.50 background
- AppShell hides SidebarNav on editor pages
- ProseMirror DevTools wired up (prosemirror-dev-toolkit, dynamic import)

**Dashboard Redesign:**
- Full-width, white background, responsive grid (up to 5 columns)
- Top bar: briefcase icon + "Gammas" title | "+ Create" button (solid deepocean)
- Filter tabs + view toggle in one row
- Card placeholders: gray.100 (no rotating colors)

**Sidebar Redesign:**
- Narrow 76px icon strip (was 200px text sidebar)
- GammaLogoIconOnly at top, Home + Members nav items with tiny labels
- User avatar with initial at bottom, deepocean.600 background
- Active state: deepocean.50 highlight

**User Picker:**
- Added avatar circles with user initials (deepocean bg)
- Removed role badges

**Ports:**
- All services moved to 4000/4001/4002 (was 3000/3001/3002)

**Docs:**
- ProseMirror schema spec at `interview/prosemirror-schema.md`
- QA agent type added to agent-system.md
- `.gitignore`: added .next, dist, tsbuildinfo, package-lock.json, node_modules (global), .playwright-cli

**Known Issues:**
- Apollo `uri` deprecation warning (cosmetic — should use HttpLink)
- packages/ui has pre-existing TS errors (from Gamma, non-blocking)

### 2026-03-25: Card Format / Aspect Ratio

**Built:**
- `cardFormat` attribute on Card node: `'16:9'` (default) or `'auto'`
- `CardFormat` type in types.ts, attribute registered in Card extension
- CardNodeView applies `aspect-ratio: 16/9` CSS when format is `16:9`, clips overflow
- Seed data: all cards default to `16:9`, couple set to `auto`

**Editor ⋯ dropdown (Gamma-style):**
- Doc info header: title, created date, creator name, X close button
- Menu items: Settings (stub), Version history (stub), Page setup... (opens modal), Delete (stub, red)
- No Undo item (Jordan removed it)

**Page Setup modal:**
- Cards / Background tabs (Background is stub)
- Format picker: Fluid (auto) / Traditional (16:9) with blue selected border
- Content alignment: top/center/bottom icon buttons (updates all cards' verticalAlign)
- Scale content to fit + Show card backdrops switches (stubs)
- `setAllCardsFormat()` / `setAllCardsVerticalAlign()` update every card in one transaction
- Editor instance threaded from EditorPage → TopBar → PageSetupModal

**Intentionally left incomplete for interview question — 16:9 overflow handling:**
The current 16:9 implementation is simple (fixed aspect ratio, overflow hidden). The full Gamma-like behavior is:
1. **No overflow** — card expands vertically when content exceeds 16:9 bounds
2. **Dashed guide line** — visual indicator at the 16:9 boundary when card is taller
3. **Scale-to-fit** — shrink text (fontScale) to keep content fitting within 16:9

This is a great interview question because it touches node views, CSS, ProseMirror transactions, and product decisions about UX tradeoffs.

### Current State
- App fully functional: dashboard, editor, user picker, WebSocket collab
- Looks like Gamma: real theme, card-based editor, matching chrome
- Card format system: 16:9 default with page setup modal in ⋯ menu
- Editor ⋯ dropdown: doc info header, settings/history/page setup/delete
- All 7 seeded docs render with card content
- Ports: client :4000, server :4001, hocuspocus :4002

### 2026-03-26: SQLite → Postgres + DB Layer Restructured to Match Gamma

**Architecture change:**
- SQLite → Postgres via docker-compose (port 5434), Redis added (port 6390)
- `docker-compose.yml` lives in `packages/server/` (matches Gamma)
- Requires `-p interview` project name to avoid conflict with Gamma's server compose

**DB layer restructured to mirror Gamma's `src/db/` pattern:**
- `prisma/` → `packages/server/src/db/` (schema, migrations, seed all under src/db)
- PrismaService: extends PrismaClientBase with Logger, OMIT_CONFIG, query log config, onModuleInit + onModuleDestroy (matches Gamma exactly)
- Exports `PrismaClient` and `PrismaTransactionClient` types (same as Gamma)
- PrismaModule: NOT @Global() — each feature module (Docs, Users, Cards) explicitly imports PrismaModule
- `postinstall` runs `prisma:generate` (matches Gamma)
- `prisma:test-setup` script added (reset --force --skip-seed + generate, matches Gamma)
- `prisma:reset` chains reset + migrate (matches Gamma)

**Why this matters for interview signal:**
- Candidates must navigate `src/db/` to find schema (not obvious `prisma/` dir)
- PrismaModule import pattern — if candidate adds a new module, they need to import PrismaModule explicitly
- PrismaService type exports test whether candidate understands the typing layer
- postinstall hook means `yarn install` triggers codegen — candidates need to understand this

### Current State
- App fully functional: dashboard, editor, user picker, WebSocket collab
- Looks like Gamma: real theme, card-based editor, matching chrome
- Card format system: 16:9 default with page setup modal in ⋯ menu
- Editor ⋯ dropdown: doc info header, settings/history/page setup/delete
- All 7 seeded docs render with card content
- Ports: client :4000, server :4001, hocuspocus :4002
- **DB: Postgres via docker-compose (was SQLite), Redis available**
- **Dev bootstrap: `yarn setup` does everything**

### 2026-04-20: First Question Drafted — Card Search (content/ydoc gap)

Jordan surfaced a natural interview question while exploring the data model: the `Doc` model has both `content` (TipTap JSON) and `ydoc` (Yjs binary), but they only agree at seed time. `ydoc` is updated every 15s via Hocuspocus; `content` never updates during live editing. `CardsService` reads from stale `content`.

Drafted as Layer 2 (~25 min, under-specified): "users want to search cards by content." Forces candidate to pick a data source and reveals whether they understood the architecture.

### 2026-04-21: Reframed as "Omnisearch" (FE polish emphasis)

Jordan pushed the question toward a Cmd-K / Raycast / Linear-style global search overlay. Renamed `card-search.md` → `omnisearch.md`. Candidate brief updated accordingly.

**Why the reframe is better:**
- The polish/taste signal dominates — dozens of small UX decisions (keyboard nav, focus mgmt, mouse-vs-keyboard conflict, grouped results, empty states, matched-substring highlighting)
- The content/ydoc gap is still there as a secondary decision — strong candidates surface it; weaker ones silently pick one
- Codebase has all the primitives (`Modal`, `ListBox`, Framer Motion, `ShortcutText`) but none of the glue (global keybind, debounce, fuzzy match, search query)
- AI can build a basic palette trivially; the polish details require *noticing*, not prompting — good AI-collaboration signal

**Pairs with card-reorder** as two FE questions with different muscles: omnisearch = polish/taste, card-reorder = interaction mechanics.

### 2026-04-21: Second Question Drafted — Card Reorder (frontend-centric)

Paired question to card-search, covers the frontend/UX judgment dimension. "Users want to reorder cards; you decide the interaction model." Written up at `docs/questions/card-reorder.md`.

**Key surface area already in the repo:**
- Card node already has `draggable: true` (ProseMirror native drag)
- No dnd library installed (framer-motion is — for animations, not drag)
- OutlinePanel is heading-based today, not card-based — candidate may repurpose
- `Card.position` in GraphQL schema is derived read-only — shouldn't be persisted

**Decision axes:**
- Interaction model: drag handle vs. arrow buttons vs. outline list drag vs. keyboard
- Implementation path: TipTap native draggable vs. external library vs. imperative commands
- Polish spectrum: none → drop indicator → animated re-layout

**Why this is a good Layer 2:**
- UX judgment is the primary signal, architecture secondary
- ProseMirror transaction mechanics catch shallow AI output — easy to ship "working" code that breaks undo or collab
- Concurrent editing via Yjs is a free probe question ("open two tabs...")

**Pairing:** card-search + card-reorder covers ~50 min and gets backend + frontend signal. Documented pairing matrix in question doc.

### Open Questions Awaiting Jordan's Input
- Which interview stack to build first (A, B, or C)?
- Should sidebar tabs be pre-labeled per stack or generic?
- Strict time per layer or free allocation?
- Should card-search be standalone or folded into Stack C?
- Do we calibrate card-reorder with an interviewee agent dry-run before locking it in?
