# Question: Card Reorder

**Layer**: 2 (partial spec — "what" not "how")
**Target time**: ~25 min
**Stack fit**: Frontend-heavy. Pairs well with card-search as a two-question set (one backend-leaning, one frontend-leaning).

## Candidate-Facing Prompt

> Our card-based editor doesn't let users reorder cards — once you create a card, it's stuck where it is. We want users to be able to move cards around within a document.
>
> Build a way to reorder cards. You decide the interaction model and where the affordance lives.

Deliberately under-specified. The prompt does *not* say:
- Drag-and-drop vs. up/down buttons vs. keyboard shortcut vs. outline sidebar list
- Where the drag handle / control lives (on the card? in the margin? in the outline panel?)
- What visual feedback during drag (ghost? drop indicator? card collapse?)
- Whether the outline panel should be involved

## Why This Question Works

### Decision Surface

The candidate picks an interaction model first, and every choice has real tradeoffs:

| Approach | Discoverability | Effort | Fits Gamma-style | Tradeoff |
|----------|-----------------|--------|------------------|----------|
| Drag handle on card hover | High | Medium | ✅ (matches Gamma) | Needs drop indicators, edge cases |
| Arrow buttons on selected card | Low | Low | ❌ | Trivial, poor UX but ships fast |
| Outline panel drag list | Medium | Medium | ✅ | Requires outline to show cards (it shows headings today) |
| Keyboard shortcut (⌘↑/↓) | Invisible | Low | Partial | Great power-user, no discovery |
| Full drag-drop across editor surface | High | High | ✅ | Conflicts with TipTap's native text drag |

Then the implementation path:
- **TipTap's built-in `draggable: true`** (already set on Card node) + ProseMirror drag hooks — native but sharp edges
- **External library** (dnd-kit, react-dnd) — cleaner API but now you have two drag systems fighting
- **Imperative commands** — candidate writes a `moveCard(from, to)` command that swaps nodes via ProseMirror transactions

### Why It's Good Frontend Signal

1. **Interaction design is the whole point.** Unlike card-search (where the architecture call dominates), here the UX call dominates. Does the candidate pick something that matches Gamma's feel? Do they narrate why?

2. **ProseMirror transaction mechanics are nontrivial.** Moving a node in a ProseMirror doc isn't drag-and-drop in a list — you write a transaction that deletes at one position and inserts at another, with position mapping. AI generates confident-looking code here that doesn't work.

3. **Collaboration edge cases surface naturally.** Cards move through Yjs/Hocuspocus — does the candidate think about what happens if two users reorder simultaneously? (Y.js CRDT handles it for free, but only if the candidate uses the editor's transaction — not if they mutate state outside it.)

4. **Visual polish has a spectrum.** No feedback at all → drop indicator line → animated re-layout. Easy to observe where the candidate stops and whether it was deliberate.

### Evaluation Rubric Alignment

| Criterion | How this question scores |
|-----------|--------------------------|
| Forces a real decision | ✅ Interaction model + implementation path, both open |
| Observable tradeoffs | ✅ UX tradeoffs + TipTap native vs. library |
| Crosses layers | ⚠️ Mostly client, but touches extension, command, node view, outline |
| Good→great spectrum | ✅ See "Expected Answers" below |
| AI-resistant | ✅ ProseMirror transaction mechanics + UX judgment — AI ships broken code confidently |

### Expected Answers

**Minimum viable (~15 min)**
- Up/down arrow buttons that appear on card hover or selection
- Swap with `editor.chain().command(...)` or a custom command that deletes + inserts
- Works for simple cases, candidate acknowledges it's a stopgap

**Better (~25 min)**
- Drag handle on card hover (left margin, matches Gamma's feel)
- Drop indicator (line or highlight) showing where card will land
- Uses TipTap's built-in draggable + handles drop in a ProseMirror plugin, OR carefully scopes an external library to just the drag handle
- Undo/redo works (because they used `editor.chain()` and didn't bypass the transaction)

**Great (~35 min if given)**
- Smooth visual feedback: card ghost while dragging, animated re-layout on drop
- Drop zones feel correct — can't drop card inside another card or outside doc root
- Collaborative: two tabs reordering concurrently stay consistent
- Keyboard accessible (⌘↑/↓ as secondary path) — or candidate explicitly defers

### Red Flags

- Mutates doc state outside the editor's transaction system (breaks undo, breaks collab)
- Picks an external library, drops it on the entire editor, then fights TipTap for the rest of the time
- Drop handler fires but card doesn't move — candidate doesn't test and moves on
- Can't explain why `draggable: true` was already on the Card node when asked
- Over-invests in animation before movement actually works

## Interviewer Guide

### Probing Questions

- "Open two tabs. What happens if you and I reorder at the same time?"
- "Try `cmd+z` after moving a card. Does it go back?"
- "Walk me through what happens in the ProseMirror doc when I drop a card."
- "Why did you pick drag over buttons (or vice versa)?"

### Pointing Toward Issues (if they're stuck)

- If they're fighting libraries: "The Card node already has `draggable: true`. What does that get you?"
- If reorder works but undo doesn't: "Try undoing. Where in your code does that decision get made?"
- If they're agonizing over UX: "What's the thing you're most unsure about? Ship a version you know isn't perfect and we'll talk about it."

### Out-of-Scope (don't ding the candidate for missing)

- Cross-document drag (drag a card from one doc to another)
- Nested card reordering inside layout items
- Touch/mobile drag
- Accessibility beyond keyboard basics
- Animation polish

## Prep Work Before Running the Question

Depending on calibration needs:

- **No prep required** — the question runs on the current baseline as-is. `Card` node has `draggable: true`, no reorder affordance exists, outline panel is heading-based.
- **Optional**: seed a doc with 5+ cards so reordering is visibly useful. Current seed has 3–4 cards per doc which is enough but tight.
- **Consider**: is it worth documenting that `draggable: true` is already set? Probably not — discovery is part of the signal.

## Question Pairing

This pairs naturally with `card-search.md` as a two-question interview:

| | Card Search | Card Reorder |
|---|-------------|--------------|
| Layer dominance | Backend / data model | Frontend / UX + ProseMirror |
| Key decision | Where does the data come from? | What's the interaction model? |
| AI-resistance lever | Architecture judgment | Transaction mechanics + taste |
| Failure mode | Silent staleness | Broken undo / broken collab |

Running both in one interview covers ~50 min and gets signal on both backend and frontend judgment. Alternatively, pick one based on what the role needs most.

## Related Files

| File | Why it matters |
|------|----------------|
| `packages/client/src/modules/tiptap_editor/extensions/Card/index.ts` | Card node def — `draggable: true` already set |
| `packages/client/src/modules/tiptap_editor/extensions/Card/CardNodeView.tsx` | Where a drag handle would live |
| `packages/client/src/components/Editor/OutlinePanel.tsx` | Heading-based today; candidate might repurpose for cards |
| `packages/client/src/hooks/useDocOutline.ts` | Pattern for iterating over doc nodes (would be useful for a card list) |
| `packages/client/package.json` | Confirm: no dnd library installed; framer-motion is available |
| `packages/server/src/cards/cards.graphql` | `Card.position` exists but is derived read-only — candidate should NOT try to persist it |
