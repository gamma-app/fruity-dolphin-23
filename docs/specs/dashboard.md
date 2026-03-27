# Dashboard Spec

Reference screenshot: `gamma-dashboard.png`

## Layout

```
┌──────────┬──────────────────────────────────────────────┐
│          │  Docs                          [Grid][List]  │
│ Dashboard│  ┌──────────────────────────────────────────┐│
│ Members  │  │ [All] [Recent] [Created by you]          ││
│          │  ├──────────────────────────────────────────┤│
│          │  │ [+ New Document]                         ││
│          │  ├──────────────────────────────────────────┤│
│          │  │ ┌─────────┐ ┌─────────┐ ┌─────────┐    ││
│          │  │ │ ██████  │ │ ██████  │ │ ██████  │    ││
│          │  │ │ ██████  │ │ ██████  │ │ ██████  │    ││
│          │  │ │         │ │         │ │         │    ││
│          │  │ │ Title   │ │ Title   │ │ Title   │    ││
│          │  │ │ 2d ago 👤│ │ 5d ago 👤│ │ 1d ago 👤│    ││
│          │  │ └─────────┘ └─────────┘ └─────────┘    ││
│          │  │                                          ││
│          │  └──────────────────────────────────────────┘│
└──────────┴──────────────────────────────────────────────┘
```

## Left Sidebar Nav

Simple vertical nav, not a full folder tree. Matches Gamma's icon rail concept but much simpler.

- **Dashboard** (active by default) — icon + label
- **Members** — icon + label
- App name/logo at top
- Current user avatar at bottom (click to open user picker)

No folders, no workspace switcher, no search, no trash.

## Page Header

- "Docs" heading
- Grid/List view toggle (right-aligned)
  - Grid: card layout (default)
  - List: table layout with columns (Title, Last edited, Edited by)
  - Persisted to localStorage

## Filter Tabs

Horizontal tabs below header:
- **All** — all docs, sorted by last edited
- **Recent** — docs sorted by last viewed/edited
- **Created by you** — docs where created_by matches current user

No Favorites tab. No sort control (always sort by most recent).

## Doc Cards (Grid View)

Each card:
- **Colored header area** — use a deterministic color based on doc ID (from a palette of 6-8 muted colors: indigo, teal, salmon, amber, etc.). No real thumbnail rendering.
- **Title** — truncated to 2 lines max
- **Subtitle line** — "Edited 2 days ago" (relative timestamp)
- **Author avatar** — small circle, bottom-left of colored area
- **Overflow menu** (⋯) — bottom-right, appears on hover
  - Rename → inline edit or modal
  - Delete → confirmation modal

Card is clickable → navigates to `/doc/[id]`.

Responsive grid:
- sm: 1 column
- md: 2 columns
- lg: 3 columns
- xl: 4 columns

## Doc List (List View)

Simple table:
- Columns: Title, Last edited (relative), Edited by (avatar + name)
- Row is clickable → navigates to `/doc/[id]`
- Overflow menu (⋯) per row with same Rename/Delete options

## New Document Button

- "New Document" button at top of doc grid/list area
- Click → POST /api/docs (creates untitled doc) → navigate to `/doc/[newId]`
- No modal, no template picker

## Delete Flow

- Overflow menu → "Delete"
- Opens Chakra AlertDialog: "Delete [doc title]?" with Cancel + Delete buttons
- DELETE /api/docs/:id → remove from list → toast "Document deleted"

## Rename Flow

- Overflow menu → "Rename"
- Opens small modal with text input pre-filled with current title
- Save → PUT /api/docs/:id → update card title → toast "Document renamed"

## States

### Loading
- Skeleton cards matching grid layout (use Chakra Skeleton)
- 6-8 skeleton cards as placeholder

### Empty (no docs)
- Centered message: "No documents yet"
- "Create your first document" button

### Error
- Toast notification for API errors
- Retry-able

## Data Fetching

- Apollo Client (`@apollo/client`)
- `useQuery(GET_DOCS)` for doc list
- `useMutation(CREATE_DOC, { refetchQueries: [{ query: GET_DOCS }] })` for create
- `useMutation(DELETE_DOC, { update(cache) { cache.evict(...) } })` for delete with optimistic cache eviction
- `useMutation(UPDATE_DOC)` for rename

## Components

```
pages/index.tsx                    # Dashboard page
components/Dashboard/
  DocGrid.tsx                      # Grid view of doc cards
  DocList.tsx                      # List/table view
  DocCard.tsx                      # Individual card in grid
  DocCardMenu.tsx                  # Overflow menu (rename, delete)
  FilterTabs.tsx                   # All / Recent / Created by you
  ViewToggle.tsx                   # Grid/List toggle
  NewDocButton.tsx                 # Create new document
  DeleteDocModal.tsx               # Confirmation dialog
  RenameDocModal.tsx               # Rename input modal
```
