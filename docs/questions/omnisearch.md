# Question: Omnisearch

**Layer**: 2 (partial spec — "what" not "how")
**Target time**: ~25–30 min
**Stack fit**: Frontend-heavy with a meaningful backend decision. Good standalone; pairs differently than card-reorder (this is about *polish*, card-reorder is about *interaction mechanics*).

## Candidate-Facing Prompt

> Users are losing track of content across their Gammas. We want a global search — a Cmd-K style overlay where users can type and jump to any doc or any card across all their documents.
>
> Build it. You decide the UX and where it lives.

Deliberately under-specified. The prompt does *not* say:
- How results are organized (docs only? cards? mixed? grouped?)
- What shows before the user types anything (empty? recent? all docs?)
- How search feels (instant? debounced? submitted on Enter?)
- Keyboard navigation depth
- How to handle the content/ydoc staleness gap (bonus decision — see below)

## Why This Question Works

### The Primary Signal: Polish and Taste

This is a **"looks like nothing; actually hides a dozen decisions"** question. Every good command palette — Linear, Raycast, Notion, VS Code — is a study in small choices compounding. A candidate who just ships "input + filtered list" gets 40% of the signal. A candidate who notices and handles:

- Focus trap on mount, ESC to dismiss, return focus on close
- Auto-focus input with caret ready
- Arrow key navigation with visible active state that doesn't fight hover
- Enter to select, Cmd+Enter / Shift+Enter variants?
- Selected item scrolls into view when navigating with keyboard
- Result groups with headers ("Documents", "Cards") and correct skip behavior
- Empty state before typing (recent? suggestions? blank?)
- Empty state after typing ("No results for 'foo'")
- Debounced input but immediate UI feedback (spinner, skeleton)
- Highlight matched substring in results
- Close on backdrop click, but not on content click
- Cmd-K opens; Cmd-K again inside the overlay closes (or focuses input)

…reveals deep product muscle. These aren't code problems — they're *noticing* problems. The codebase gives the candidate Chakra `Modal`, `Input`, `Menu`, a `ListBox`, and Framer Motion. They compose. The decisions are theirs.

### Decision Surface

**UX decisions** (the primary signal):
| Decision | Cheap option | Better option |
|----------|--------------|---------------|
| Entry point | Button in top bar | Cmd-K global + button + placeholder hint |
| Before typing | Empty | Recent docs or all docs |
| Result organization | Flat list | Grouped by type with headers |
| Keyboard nav | None | Arrow keys + visible active row + scroll-into-view |
| Match feedback | None | Highlight matched substring in result |
| Close behavior | X button | ESC + backdrop + X all work, focus returns |
| Loading | Blocking spinner | Inline skeleton / keep last results visible |
| Mobile | Ignore | Responsive or explicit defer |

**Implementation decisions**:
| Decision | Cheap | Better |
|----------|-------|--------|
| Where lookup happens | Load all docs, filter client-side | New GraphQL query, debounced |
| Fuzzy matching | `includes()` | Fuzzy library or Postgres ILIKE |
| Global keybind | Per-page `useEffect` | App-level provider |
| Focus mgmt | Chakra `Modal` defaults | Explicit `initialFocusRef`, returnFocusOnClose |

**Backend decision (the callback to the original conversation)**:

The candidate still has to pick a data source for card content — `Doc.content` (stale) vs. `Doc.ydoc` (accurate but binary) vs. a new sync. It's still real, still there. But now it's one decision among many frontend ones, not *the* decision. Strong candidates will surface it as a question: "I noticed `content` doesn't update during edits — how accurate do we need this to be?" Weaker candidates will silently pick one and move on. Same signal as before, but demoted to secondary.

### What Makes This AI-Resistant

AI trivially writes "cmd-K palette with fuzzy search in React." It even handles ESC and arrow keys. What AI does *not* do well without specific direction:

- Return focus to the trigger element on close
- Scroll the active result into view during keyboard nav
- Handle the "user types, hovers with mouse, then keyboards again" cursor conflict (mouse hover shouldn't steal the keyboard-selected row; arrow key should win)
- Debounce the query but not the UI — input stays snappy
- Group headers that are *skipped* by arrow keys (not selectable)
- Distinguish "no query yet" from "query returned nothing"

A candidate using AI well will guide the model through these. A candidate copy-pasting will miss several.

### Evaluation Rubric Alignment

| Criterion | How this question scores |
|-----------|--------------------------|
| Forces a real decision | ✅ Dozens of small UX decisions |
| Observable tradeoffs | ✅ Every polish call is a deliberate stop |
| Crosses layers | ✅ Client-heavy, touches server (new query), touches data model (stale content) |
| Good→great spectrum | ✅ Huge spectrum — see below |
| AI-resistant | ✅ Polish details require noticing, not prompting |

### Expected Answers

**Minimum viable (~15 min)**
- Modal with input + filtered list of docs (titles only)
- Opens via a button; maybe Cmd-K if easy
- Click to navigate; ESC closes
- Works. Feels generic.

**Better (~25 min)**
- Cmd-K from anywhere; hint in top bar
- Searches docs AND card content (picks a data source, acknowledges staleness)
- Arrow key navigation with visible active row
- Result groups: "Documents" / "Cards in [doc name]"
- Empty state before typing, "No results" after
- Debounced input; focus returns to trigger on close

**Great (~35 min if given)**
- All of "Better" plus:
- Matched substring highlighted in results
- Active row scrolls into view on keyboard nav
- Mouse hover doesn't steal keyboard selection
- Loading state that doesn't feel janky (keep previous results, subtle spinner)
- Recent or suggested docs shown before typing
- Card results navigate to the specific card (scroll + highlight), not just the doc

### Red Flags

- Ships the feature, never tries keyboard navigation themselves — means they didn't use what they built
- Mouse hover and keyboard selection fight each other — didn't notice
- Loading causes the list to jump/clear on every keystroke — no debounce, no skeleton
- Global keybind handler leaks across navigations (no cleanup)
- Can't explain the content/ydoc staleness question if asked — didn't orient
- Over-builds: fuzzy ranking algorithm before basic `includes` works

## Interviewer Guide

### Probing Questions

- "Try navigating with just your keyboard — Cmd-K, type, arrow down, enter. How does it feel?"
- "What happens if I open it, type, then hover a different row with the mouse?"
- "You pressed Cmd-K from the dashboard. Does it work from the editor?"
- "Close the palette. Where did focus go?"
- "How fresh are card results? If I just edited a card, does it show up?"
- "If we had 10,000 docs, where does this break?"

### Pointing Toward Issues (if they're stuck)

- If they haven't tried keyboard nav: "Show me how a power user would use this."
- If search is loading-blocking: "Try typing fast. Watch the list."
- If they're deep in fuzzy-match tuning: "Does `includes()` work? Ship that, we'll revisit."
- If they haven't thought about card results: "Can I search for text that's *inside* a doc?"

### Out-of-Scope (don't ding for missing)

- Fuzzy ranking quality (`includes` is fine)
- Permissions / multi-tenant
- Server-side indexing / Postgres FTS
- Recent searches persistence
- Mobile / touch
- Accessibility beyond keyboard + focus (ARIA combobox roles would be great but not expected)

## Primitives Available (for interviewer reference)

The candidate has everything they need to compose without new dependencies:

- `Modal`, `ModalOverlay`, `ModalContent` (Chakra) — focus trap, ESC, backdrop all built-in
- `Input` with `_focusVisible` styling
- `ListBox` in `@interview/ui` — combobox-style scrollable list with active item states
- Framer Motion — available for entry animation
- `FiSearch` icon from react-icons
- `ShortcutText` component — OS-aware shortcut display (Cmd/Ctrl)
- Apollo `useQuery` — standard data pattern, matches `GET_DOCS`

What's explicitly NOT there (candidate builds or imports):
- Global keyboard shortcut handler
- Debounce utility
- Fuzzy matching library
- Any search GraphQL query

## Prep Work Before Running the Question

- **No baseline changes required.** Everything the candidate needs is already in place.
- **Optional**: seed a doc with known distinctive card text, so card-level search produces a satisfying "aha" hit during the interview.

## Question Pairing

This pairs cleanly with `card-reorder.md`. Different FE muscles:

| | Omnisearch | Card Reorder |
|---|------------|--------------|
| Signal | Polish, taste, *noticing* | Interaction mechanics, ProseMirror |
| Primary risk | Unpolished "works but feels wrong" | Broken undo / broken collab |
| AI-resistance lever | Compounding small decisions | Transaction correctness |
| Satisfaction curve | Smooth (many small wins) | Step function (doesn't work → works) |

Running both in ~50 min gets broad FE signal across two axes.

## Related Files

| File | Why it matters |
|------|----------------|
| `packages/client/src/components/UserPicker/UserPickerModal.tsx` | Closest existing "picker" pattern — loose reference |
| `packages/ui/src/components/ListBox/ListBox.tsx` | Prebuilt scrollable list with active item states |
| `packages/client/src/components/Editor/TopBar.tsx` | Natural home for a search button / hint |
| `packages/client/src/components/Layout/SidebarNav.tsx` | Alt location for search entry point |
| `packages/client/src/graphql/docs.ts` | Pattern for a new `searchDocs` query |
| `packages/server/src/db/schema.prisma` | `Doc.content` vs `Doc.ydoc` — the staleness gap |
| `packages/server/src/cards/cards.service.ts` | Existing stale read from `content` |
