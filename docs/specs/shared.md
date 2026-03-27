# Shared Package Spec

## Overview

Shared TypeScript types used across client, server, and hocuspocus packages. Keeps API contracts in sync.

## Types (`src/types.ts`)

```typescript
// User
export type User = {
  id: string
  name: string
  avatarUrl: string | null
  role: string
  createdAt: string // ISO date
}

// Doc (API response shape)
export type Doc = {
  id: string
  title: string
  content: string | null // TipTap JSON string
  createdAt: string // ISO date
  updatedAt: string // ISO date
  createdBy: User
  updatedBy: User
}

// Doc list item (no content field for list view)
export type DocListItem = {
  id: string
  title: string
  createdAt: string
  updatedAt: string
  createdBy: User
  updatedBy: User
}

// API request types
export type CreateDocInput = {
  title?: string
  createdById: string
}

export type UpdateDocInput = {
  title?: string
  content?: string
  updatedById?: string
}
```

## Project Structure

```
packages/shared/
  src/
    types.ts
    index.ts    # barrel export
  package.json
  tsconfig.json
```

## package.json

```json
{
  "name": "@interview/shared",
  "private": true,
  "main": "src/index.ts",
  "types": "src/index.ts",
  "scripts": {
    "build": "tsc",
    "typecheck": "tsc --noEmit"
  },
  "devDependencies": {
    "typescript": "^5.3.0"
  }
}
```
