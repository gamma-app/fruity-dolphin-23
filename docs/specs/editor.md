# Editor Page Spec

Reference screenshots: `gamma-editor.png`, `gamma-bubble-menu.png`

## Layout

```
┌─────────────────────────────────────────────────────────────┐
│ [G] [←]  Doc Title (editable)                  ● Saved [👤]│
├────────────┬────────────────────────────┬───────────────────┤
│            │                            │ [Comments|History │
│ Outline    │                            │  |Info]           │
│ (headings) │   TipTap Editor            │                   │
│            │   (continuous doc)         │  Sidebar content  │
│ H1 Title   │                            │  (stubs)          │
│  H2 Sub    │  ┌──────────────────────┐  │                   │
│  H2 Sub    │  │ BubbleMenu (on sel.) │  │                   │
│ H1 Title   │  └──────────────────────┘  │                   │
│            │                            │                   │
├────────────┤                            │                   │
│ (resizable)│                            │ (resizable)       │
└────────────┴────────────────────────────┴───────────────────┘
```

## Top Bar

Fixed height (~48px), full width. Flex row.

**Left section:**
- App logo (small, links to dashboard)
- Back arrow (←) — navigates to dashboard
- Doc title — Chakra `Editable` component
  - Click to edit, Enter to save
  - PUT /api/docs/:id on blur/submit
  - Placeholder: "Untitled"
  - Truncate with ellipsis if long

**Right section:**
- Save indicator — small dot + text
  - Green dot + "Saved" when synced
  - Orange dot + "Saving..." during Hocuspocus sync
  - Red dot + "Offline" if disconnected
- Current user avatar (click → user picker)

No Theme, Share, Agent, or Present buttons. Keep it minimal.

## Left Panel — Document Outline

Auto-generated from headings in the document (H1, H2, H3).

- Extracts heading text from TipTap editor state
- Renders as indented list:
  - H1: no indent
  - H2: 1 level indent
  - H3: 2 levels indent
- Click → scrolls editor to that heading (smooth scroll)
- Active heading highlighted based on scroll position
- Updates live as user types/edits headings
- Empty state: "No headings" message

**Panel behavior:**
- Resizable width (drag handle on right edge)
- Default width: ~220px
- Min width: 160px, max width: 360px
- Collapsible (toggle button or drag to min)
- Hidden on small screens (< lg breakpoint)

## Main Editor Area

Centered, takes remaining horizontal space.

### TipTap 3 Editor
- Continuous document (NOT card/slide-based)
- Content area has max-width (~720px) centered within the available space
- Comfortable padding around content
- Content loaded via Hocuspocus (Yjs sync from server)

### Bubble Menu (on text selection)

Appears floating above selected text. Uses TipTap `BubbleMenu` extension.

**Items (left to right):**
1. **Text type dropdown** — "Normal text" / "Heading 1" / "Heading 2" / "Heading 3"
2. **Bold** (B)
3. **Italic** (I)
4. **Strikethrough** (S)
5. **Code** (`</>`)
6. **Link** (🔗) — input for URL on click
7. **Bullet list** (•)
8. **Ordered list** (1.)

No text color, alignment, AI, superscript, underline, or comment button.

### Editor Extensions (baseline)

- `StarterKit` (includes history, bold, italic, strike, code, headings, lists, etc.)
- `Link` (clickable links, paste URL detection)
- `Collaboration` (Yjs sync via Hocuspocus)
- `Placeholder` ("Start typing..." when doc is empty)
- `BubbleMenu` (formatting toolbar on selection)
- `CodeBlock` (fenced code blocks)

No slash menu, no mentions, no drag handle, no AI, no images in baseline.

## Right Panel — Sidebar

Tab-based panel for future interview features.

**Tabs:**
- **Comments** — stub, empty state: "No comments yet"
- **History** — stub, empty state: "No version history"
- **Info** — stub, shows doc metadata (created by, created at, last edited, word count)

Info tab is the only one with real content in the baseline. Comments and History are explicitly stubs with empty state messages — these are surfaces candidates will build in interview scenarios.

**Panel behavior:**
- Same resizable system as left panel
- Default width: ~300px
- Min width: 240px, max width: 480px
- Collapsible
- Hidden on small screens (< xl breakpoint)

**Resizable panel system (shared by left + right):**
- Drag handle on the inner edge
- Cursor changes to col-resize on hover
- Smooth resize, no janky reflows
- Width persisted to localStorage
- Use a shared `ResizablePanel` component

## Hocuspocus Connection

- `HocuspocusProvider` created on editor page mount
- Connects to `ws://localhost:3002` with doc ID as document name
- `forceSyncInterval: 15000` (re-sync every 15s)
- On status change → update save indicator
- On sync → editor becomes editable
- On disconnect → show "Offline" indicator
- Clean up provider on page unmount

## Navigation

- Browser back button works (Next.js router)
- Back arrow in top bar → `/` (dashboard)
- Logo in top bar → `/` (dashboard)

## Components

```
pages/doc/[id].tsx                     # Editor page
components/Editor/
  EditorPage.tsx                       # Full page layout (top bar + panels + editor)
  TopBar.tsx                           # Logo, back, title, save status, avatar
  EditableTitle.tsx                    # Inline editable doc title
  SaveIndicator.tsx                    # Saved/Saving.../Offline dot
  TiptapEditor.tsx                     # TipTap editor wrapper
  BubbleMenu.tsx                       # Formatting bubble menu
  OutlinePanel.tsx                     # Left panel, heading-based outline
  Sidebar/
    index.tsx                          # Tab container (Comments, History, Info)
    CommentsTab.tsx                    # STUB
    HistoryTab.tsx                     # STUB
    InfoTab.tsx                        # Doc metadata (working)
  ResizablePanel.tsx                   # Shared resizable panel component
  extensions/
    index.ts                           # Extension bundle
    example.ts                         # Template showing how to add custom extensions
hooks/
  useHocuspocus.ts                     # Hocuspocus provider setup + lifecycle
  useDocOutline.ts                     # Extract headings from editor state
  useSaveStatus.ts                     # Track save/sync state
```
