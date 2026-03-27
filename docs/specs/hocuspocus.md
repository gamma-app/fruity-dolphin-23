# Hocuspocus Spec

## Overview

Standalone Hocuspocus WebSocket server for real-time collaborative editing. Does NOT touch the database — calls back to the NestJS server API for document persistence.

Mirrors Gamma's architecture: Hocuspocus → GammaPersistence extension → API.

## Setup

- Package: `@hocuspocus/server` (v2.15.x)
- Port: 3002
- Dependencies: `@hocuspocus/server`, `yjs`, `node-fetch` (or native fetch)

## Server Entry (`src/index.ts`)

```typescript
import { Server } from '@hocuspocus/server'
import { Persistence } from './persistence'

const server = Server.configure({
  port: 3002,
  extensions: [new Persistence()],
  async onConnect({ documentName }) {
    console.log(`Client connected to: ${documentName}`)
  },
  async onDisconnect({ documentName }) {
    console.log(`Client disconnected from: ${documentName}`)
  },
})

server.listen()
```

Graceful shutdown on SIGTERM/SIGINT:
```typescript
process.on('SIGTERM', () => server.destroy())
process.on('SIGINT', () => server.destroy())
```

## Persistence Extension (`src/persistence.ts`)

Custom Hocuspocus extension that loads/saves Yjs document state via the NestJS server API.

```typescript
import { Extension, onLoadDocumentPayload, onStoreDocumentPayload } from '@hocuspocus/server'
import { encodeStateAsUpdate, applyUpdate } from 'yjs'

const API_HOST = process.env.API_HOST || 'http://localhost:3001'

export class Persistence implements Extension {
  async onLoadDocument({ document, documentName }: onLoadDocumentPayload) {
    // Fetch saved Yjs state from server
    const res = await fetch(`${API_HOST}/api/docs/${documentName}/ydoc`)

    if (!res.ok) return // New doc, no saved state yet

    const { ydoc } = await res.json()
    if (ydoc) {
      const update = Buffer.from(ydoc, 'base64')
      applyUpdate(document, new Uint8Array(update))
    }
  }

  async onStoreDocument({ document, documentName }: onStoreDocumentPayload) {
    // Save Yjs state to server
    const update = encodeStateAsUpdate(document)
    const ydoc = Buffer.from(update).toString('base64')

    await fetch(`${API_HOST}/api/docs/${documentName}/ydoc`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ydoc }),
    })
  }
}
```

Key behaviors:
- `onLoadDocument` — called when a client connects and the doc isn't in memory yet. Fetches from server API.
- `onStoreDocument` — called on document changes (Hocuspocus handles debouncing internally). Saves to server API.
- If server returns 404 or no ydoc data, the document starts empty (new doc case).

## Environment Variables

- `API_HOST` — server URL (default: `http://localhost:3001`)
- `PORT` — listen port (default: `3002`)

## Project Structure

```
packages/hocuspocus/
  src/
    index.ts          # Server entry + configuration
    persistence.ts    # Custom persistence extension
  package.json
  tsconfig.json
```

## package.json

```json
{
  "name": "@interview/hocuspocus",
  "private": true,
  "scripts": {
    "dev": "ts-node-dev --respawn src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js"
  },
  "dependencies": {
    "@hocuspocus/server": "^2.15.0",
    "yjs": "^13.6.0"
  },
  "devDependencies": {
    "ts-node-dev": "^2.0.0",
    "typescript": "^5.3.0"
  }
}
```

## Connection Flow

1. Client creates `HocuspocusProvider` with `name: docId`
2. WebSocket connects to `ws://localhost:3002`
3. Hocuspocus calls `onLoadDocument` → fetches from server API
4. Yjs state applied to in-memory document
5. Client syncs via Yjs protocol
6. On changes, Hocuspocus calls `onStoreDocument` → saves to server API
7. Multiple clients on same doc share the in-memory Yjs document (real-time sync)
8. On disconnect (all clients leave), doc stays in memory briefly then is garbage collected
