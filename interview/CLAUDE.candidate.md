# Gamma Interview

## Architecture

```
Client (Next.js :4000)  ──GraphQL──>  Server (NestJS :4001)
                                          |
Hocuspocus (:4002)      ──REST────>       |  (load/save ydoc state)
                                          v
                                      PostgreSQL (:5434)
```

Only the server touches the database. Hocuspocus calls the server's REST API for ydoc persistence. The client uses GraphQL (Apollo) for structured data and connects to Hocuspocus over WebSocket for real-time editing.

## Packages

| Package | Path | Description |
|---------|------|-------------|
| `@interview/client` | `packages/client` | Next.js (pages router), Chakra UI v2, TipTap 3, Apollo Client |
| `@interview/server` | `packages/server` | NestJS, Prisma + PostgreSQL, GraphQL (schema-first), REST for ydoc endpoints |
| `@interview/hocuspocus` | `packages/hocuspocus` | @hocuspocus/server, custom persistence extension that syncs ydoc state through the server |
| `@interview/ui` | `packages/ui` | Design system: Chakra theme, colors, icons (Font Awesome), components |
| `@interview/shared` | `packages/shared` | Shared types and constants |

## Conventions

- Follow NestJS module/service/resolver pattern — `DocsModule` is the reference implementation
- Prisma for all DB access, schema and migrations live in `packages/server/src/db/`
- Each NestJS module that needs database access imports `PrismaModule` explicitly
- GraphQL schema-first with `.graphql` files
- Apollo Client on the frontend
- Functional React components, hooks, no class components
- Chakra UI for all styling

## Getting Started

Run `/start-interview` to get your task.
