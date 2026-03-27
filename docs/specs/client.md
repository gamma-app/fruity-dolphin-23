# Client Spec

## Overview

Next.js app with pages router, Chakra UI v2, TipTap 3, Apollo Client. See `dashboard.md` and `editor.md` for page-specific specs. This doc covers the shared shell: layout, navigation, user picker, theme, API client.

Mirrors Gamma's client stack: Next.js + Chakra + Apollo Client + TipTap.

## Setup

- Framework: Next.js (pages router)
- UI: Chakra UI v2
- Editor: TipTap 3 (`@tiptap/react`, `@tiptap/starter-kit`, `@tiptap/extension-link`, `@tiptap/extension-collaboration`, `@tiptap/extension-placeholder`)
- Collaboration: `@hocuspocus/provider`, `yjs`
- Data fetching: `@apollo/client` (GraphQL)
- Port: 3000

## Layout

All pages share a layout wrapper with left sidebar nav.

```
┌──────────┬─────────────────────────────────┐
│          │                                 │
│  Sidebar │   Page Content                  │
│  Nav     │                                 │
│          │                                 │
│ [logo]   │                                 │
│ Dashboard│                                 │
│ Members  │                                 │
│          │                                 │
│          │                                 │
│          │                                 │
│ [avatar] │                                 │
└──────────┴─────────────────────────────────┘
```

### Sidebar Nav

- Fixed width: ~60px (icon-only) or ~200px (expanded) — pick one, don't need toggle
- Recommendation: ~200px fixed with icon + label
- Background: white, right border
- Top: App logo/name ("Docs" or similar)
- Nav items:
  - Dashboard (house icon) — links to `/`
  - Members (people icon) — links to `/members`
- Bottom: Current user avatar (small, circular). Click opens user picker modal.

### App Shell Component

```typescript
// components/Layout/AppShell.tsx
// Wraps all pages with sidebar + content area
// Reads current user from context/cookie
// Shows user picker if no user selected
```

## User Identity System

### User Picker Modal

On first visit (no cookie), shows a modal: "Who are you?"

- List of 4 seeded users (avatar placeholder + name + role)
- Click a user → sets cookie `userId` + updates React context
- Modal is not dismissible without picking (no close button on first visit)
- After first pick: avatar in sidebar bottom opens the picker to switch users

### User Context

```typescript
// context/UserContext.tsx
const UserContext = createContext<{
  currentUser: User | null
  setCurrentUser: (user: User) => void
}>()
```

- On app load: read `userId` cookie → fetch user from `/api/users/:id` → set context
- If no cookie: show picker modal
- Cookie persists across page reloads

## Apollo Client Setup

### Provider (`_app.tsx`)

```typescript
const client = new ApolloClient({
  uri: process.env.NEXT_PUBLIC_GRAPHQL_URL || 'http://localhost:3001/graphql',
  cache: new InMemoryCache(),
})

// Wrap app with ApolloProvider
<ApolloProvider client={client}>
  <ChakraProvider>
    ...
  </ChakraProvider>
</ApolloProvider>
```

### GraphQL Operations

```typescript
// graphql/docs.ts
export const GET_DOCS = gql`
  query GetDocs {
    docs {
      id
      title
      createdAt
      updatedAt
      createdBy { id name avatarUrl }
      updatedBy { id name avatarUrl }
    }
  }
`

export const GET_DOC = gql`
  query GetDoc($id: ID!) {
    doc(id: $id) {
      id
      title
      content
      createdAt
      updatedAt
      createdBy { id name avatarUrl }
      updatedBy { id name avatarUrl }
    }
  }
`

export const CREATE_DOC = gql`
  mutation CreateDoc($input: CreateDocInput!) {
    createDoc(input: $input) {
      id
      title
    }
  }
`

export const UPDATE_DOC = gql`
  mutation UpdateDoc($id: ID!, $input: UpdateDocInput!) {
    updateDoc(id: $id, input: $input) {
      id
      title
      content
    }
  }
`

export const DELETE_DOC = gql`
  mutation DeleteDoc($id: ID!) {
    deleteDoc(id: $id) {
      id
    }
  }
`

// graphql/users.ts
export const GET_USERS = gql`
  query GetUsers {
    users { id name avatarUrl role }
  }
`

export const GET_USER = gql`
  query GetUser($id: ID!) {
    user(id: $id) { id name avatarUrl role }
  }
`
```

### Usage in Components

```typescript
// Apollo hooks — no React Query
const { data, loading, error } = useQuery(GET_DOCS)
const [createDoc] = useMutation(CREATE_DOC, {
  refetchQueries: [{ query: GET_DOCS }],
})
const [deleteDoc] = useMutation(DELETE_DOC, {
  update(cache, { data }) {
    // Evict from cache for optimistic update
    cache.evict({ id: cache.identify(data.deleteDoc) })
  },
})
```

### REST Client (ydoc only)

Hocuspocus ydoc endpoints remain REST (binary data, not worth GraphQL overhead):

```typescript
// api/ydoc.ts
const API_HOST = process.env.NEXT_PUBLIC_API_HOST || 'http://localhost:3001'

export const ydocApi = {
  get: (id: string) => fetch(`${API_HOST}/api/docs/${id}/ydoc`).then(r => r.json()),
  save: (id: string, ydoc: string) => fetch(`${API_HOST}/api/docs/${id}/ydoc`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ydoc }),
  }),
}
```

## Theme

Chakra UI v2 theme extending default. Use Gamma's indigo-based color palette.

```typescript
const theme = extendTheme({
  colors: {
    brand: {
      50: '#EEF2FF',
      100: '#E0E7FF',
      200: '#C7D2FE',
      300: '#A5B4FC',
      400: '#818CF8',
      500: '#6366F1',  // primary
      600: '#4F46E5',
      700: '#4338CA',
      800: '#3730A3',
      900: '#312E81',
    },
  },
  fonts: {
    heading: 'Inter, system-ui, sans-serif',
    body: 'Inter, system-ui, sans-serif',
  },
})
```

Card colors palette (for dashboard doc cards):
```typescript
const cardColors = [
  '#EEF2FF', // indigo-50
  '#E0F2FE', // sky-50
  '#FEF3C7', // amber-50
  '#FCE7F3', // pink-50
  '#D1FAE5', // emerald-50
  '#EDE9FE', // violet-50
  '#FEE2E2', // red-50
  '#E0E7FF', // indigo-100
]
// Deterministic: cardColors[hashCode(doc.id) % cardColors.length]
```

## Members Page (`/members`)

Simple page showing all seeded users.

- Page title: "Team Members"
- Grid or list of user cards:
  - Avatar (placeholder circle with initials if no URL)
  - Name
  - Role badge (engineer, designer, pm)
  - "You" badge if current user
- No actions — read-only

## Pages Structure

```
pages/
  _app.tsx              # ChakraProvider, QueryClientProvider, UserProvider, Layout
  index.tsx             # Dashboard (see dashboard.md)
  doc/[id].tsx          # Editor (see editor.md)
  members.tsx           # Members page
```

## Component Structure

```
components/
  Layout/
    AppShell.tsx         # Sidebar + content wrapper
    SidebarNav.tsx       # Left nav (Dashboard, Members, avatar)
  UserPicker/
    UserPickerModal.tsx  # "Who are you?" modal
  Dashboard/             # See dashboard.md
  Editor/                # See editor.md
  Members/
    MemberCard.tsx       # User card with avatar, name, role
context/
  UserContext.tsx         # Current user state + cookie
graphql/
  docs.ts                # Doc queries + mutations (gql tags)
  users.ts               # User queries (gql tags)
api/
  ydoc.ts                # REST client for ydoc endpoints only
theme/
  index.ts               # Chakra theme config
```

## package.json key dependencies

```json
{
  "dependencies": {
    "next": "^14",
    "react": "^18",
    "@chakra-ui/react": "^2",
    "@emotion/react": "^11",
    "@emotion/styled": "^11",
    "framer-motion": "^10",
    "@apollo/client": "^3",
    "graphql": "^16",
    "@tiptap/react": "^3",
    "@tiptap/starter-kit": "^3",
    "@tiptap/extension-link": "^3",
    "@tiptap/extension-collaboration": "^3",
    "@tiptap/extension-placeholder": "^3",
    "@hocuspocus/provider": "^2.15",
    "yjs": "^13.6",
    "js-cookie": "^3"
  }
}
```
