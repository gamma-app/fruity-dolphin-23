# Question: Card Search

**Layer**: 2 (partial spec — "what" not "how")
**Target time**: ~25 min
**Stack fit**: Standalone, or Stack C ("Knowledge Base") layer 1

## Candidate-Facing Prompt

> Users want to find specific content across their documents — right now the dashboard only surfaces doc titles. Add a way for users to search cards by their content.
>
> Scope it however you think makes sense in ~25 minutes. Show us your work as you go — what you're deciding, what you're cutting, and why.

Deliberately under-specified. The prompt does *not* say:
- Where the search UI lives (dashboard? editor? global?)
- What's searchable (card body text? titles? both?)
- How results behave (jump to card? preview? filter list?)
- How fresh results need to be

## Why This Question Works

### The Hidden Decision: `content` vs `ydoc`

The `Doc` model stores document content in two fields:
- `content` — TipTap JSON, human-readable, **only populated at seed time**
- `ydoc` — Yjs binary CRDT, updated by Hocuspocus every ~15s during live editing

These get out of sync the moment anyone edits. The `CardsService` already reads from `content` and returns stale data post-edit — the bug is sitting in the codebase.

A candidate building search must pick a data source. Their choice reveals how deeply they understood the system.

### Decision Surface

| Approach | Correctness | Write cost | Read cost | Complexity |
|----------|-------------|------------|-----------|------------|
| Read from `content` JSON | ❌ stale after edits | free | cheap | trivial |
| Decode `ydoc` on each query | ✅ always fresh | free | expensive | moderate |
| Sync `content` from `ydoc` on save | ✅ fresh | +1 decode per save | cheap | moderate |
| Denormalize to a `cards` table | ✅ fresh + indexable | +extract per save | cheap + indexed | high |
| Postgres FTS / tsvector | ✅ fresh + indexable | +extract per save | very cheap | high |

Two competent engineers would legitimately pick different approaches here and both be defensible.

### Evaluation Rubric Alignment

| Criterion | How this question scores |
|-----------|--------------------------|
| Forces a real decision | ✅ Multiple valid approaches with real tradeoffs |
| Observable tradeoffs | ✅ Correctness vs speed, read-time vs write-time, scope |
| Crosses layers | ✅ DB / server resolver / possibly Hocuspocus / client UI |
| Good→great spectrum | ✅ See "Expected Answers" below |
| AI-resistant | ✅ AI builds search trivially; the *data source choice* requires human judgment |

### Expected Answers

**Minimum viable (~15 min)**
- New GraphQL query `searchCards(query: String!)` or `searchDocs`
- Iterates `Doc.content` JSON, extracts card text, filters by substring
- Simple input on the dashboard, renders hits
- **Candidate acknowledges staleness explicitly** — this is the key signal

**Better (~25 min)**
- Notices `content`/`ydoc` gap and picks an approach deliberately
- Option A: hooks into `PUT /api/docs/:id/ydoc` to re-sync `content` on save
- Option B: decodes `ydoc` on query (Y.applyUpdate → extract text)
- Search results link to the specific card (anchor, scroll, or highlight)

**Great (~35 min if given)**
- Hocuspocus persistence extension updates `content` on save, so editing stays consistent
- Extracted text cached on a new field (`searchText`) separate from `content` JSON
- Search UI handles empty states, debounced input, result previews with snippet
- Clean scope cut: candidate explicitly defers FTS / pagination / highlighting

### Red Flags

- Silently reads from `content` without noticing/mentioning staleness
- Builds a search endpoint, never tests against an actual edited doc
- Over-engineers: builds tsvector indexes and a migration for a 25-min task
- Can't explain *why* they chose their data source when asked

## Interviewer Guide

### Probing Questions (if candidate doesn't surface them)

- "What happens if a user searches for text they just typed into a card?"
- "Walk me through what's in `Doc.content` vs `Doc.ydoc` — when does each get updated?"
- "If we ship this to 1000 docs, where does it break?"

### Pointing Toward the Gap (if they're stuck)

Point at `packages/server/src/cards/cards.service.ts` — ask "how does this stay in sync with what's in the editor right now?" Most candidates will trace from there.

### Out-of-Scope (don't ding the candidate for missing)

- Real-time index updates across connected clients
- Multi-doc snippet ranking / relevance scoring
- Permissions / multi-tenancy
- Postgres FTS setup — valid to defer explicitly

## Prep Work Before Running the Question

The baseline currently has no search UI at all. For the question to run cleanly:
- No prep needed on server — `Doc.content`, `Doc.ydoc`, and `CardsService` are already in place
- Dashboard needs a place to put a search input (or candidate adds one themselves — also a signal)
- Consider seeding one doc where `content` and `ydoc` deliberately disagree, so staleness is visible without the candidate having to edit first. Optional — editing a doc in a second tab also surfaces it.

## Related Files

| File | Why it matters |
|------|----------------|
| `packages/server/src/db/schema.prisma` | `Doc.content` vs `Doc.ydoc` |
| `packages/server/src/cards/cards.service.ts` | Existing stale read from `content` |
| `packages/server/src/docs/docs.controller.ts` | `PUT /api/docs/:id/ydoc` — where sync could hook in |
| `packages/hocuspocus/src/persistence.ts` | Alternative hook point for content sync |
| `packages/server/src/db/seed.ts` | `contentToYdocBuffer()` — reference for the reverse direction |
