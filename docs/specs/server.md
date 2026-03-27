# Server Spec

## Overview

NestJS API server with GraphQL (Apollo) + Prisma + SQLite. This is the only package that touches the database. Hocuspocus calls back to this server for document persistence via REST endpoints (ydoc only — the rest is GraphQL).

Mirrors Gamma's NestJS module/service/resolver pattern. Schema-first GraphQL with `.graphql` files and resolvers, same as Gamma.

## Setup

- Framework: NestJS (latest)
- API: GraphQL via `@nestjs/graphql` + `@apollo/server` (schema-first)
- ORM: Prisma with SQLite
- Port: 3001
- CORS: Allow origin `http://localhost:3000`

## Mixed Transport: GraphQL + REST

Intentionally uses BOTH GraphQL resolvers and REST controllers — same as Gamma. This is not an accident; it creates real complexity candidates must navigate.

**GraphQL (resolvers):**
- Docs CRUD (queries + mutations)
- Users (queries)
- Future: comments, versions, etc. (candidate decides transport)

**REST (controllers):**
- `GET /api/docs/:id/ydoc` + `PUT /api/docs/:id/ydoc` — Hocuspocus persistence (binary Yjs data)
- `GET /api/health` — healthcheck
- Future: webhooks, file uploads, etc. (candidate decides transport)

**Why both:** Gamma uses GraphQL for structured data and REST for binary/infra endpoints. Having both in the codebase means candidates must understand which pattern applies where — and when they add new features, they have to make a judgment call about which to use. That decision is interview signal.

Schema-first approach: `.graphql` files define the schema, NestJS auto-generates TypeScript types.

## Prisma Schema

```prisma
datasource db {
  provider = "sqlite"
  url      = "file:./dev.db"
}

generator client {
  provider = "prisma-client-js"
}

model User {
  id          String   @id @default(cuid())
  name        String
  avatarUrl   String?
  role        String   // "engineer", "designer", "pm"
  createdAt   DateTime @default(now())

  createdDocs Doc[]    @relation("CreatedBy")
  updatedDocs Doc[]    @relation("UpdatedBy")
}

model Doc {
  id          String   @id @default(cuid())
  title       String   @default("Untitled")
  content     String?  // TipTap JSON as string
  ydoc        Bytes?   // Yjs document state as binary
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  createdById String
  createdBy   User     @relation("CreatedBy", fields: [createdById], references: [id])

  updatedById String
  updatedBy   User     @relation("UpdatedBy", fields: [updatedById], references: [id])
}
```

## Module Structure

Follow NestJS conventions. Each module has its own directory with module, service, resolver, and GraphQL schema files. Matches Gamma's pattern.

```
src/
  main.ts                    # Bootstrap NestJS app
  app.module.ts              # Root module, imports all feature modules + GraphQLModule
  app.controller.ts          # REST: healthcheck endpoint
  graphql.ts                 # Generated TypeScript types from schema (via ts-morph or graphql-codegen)
  docs/
    docs.module.ts
    docs.service.ts          # Business logic, Prisma queries
    docs.resolver.ts         # GraphQL resolver (@Resolver, @Query, @Mutation)
    docs.controller.ts       # REST controller (ydoc endpoints ONLY)
    docs.graphql             # GraphQL schema for docs
  users/
    users.module.ts
    users.service.ts
    users.resolver.ts        # GraphQL resolver
    users.graphql            # GraphQL schema for users
  prisma/
    prisma.module.ts         # Global Prisma module
    prisma.service.ts        # PrismaClient singleton (extends OnModuleInit)
```

## PrismaService

```typescript
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  async onModuleInit() {
    await this.$connect()
  }
}
```

Provided globally via `PrismaModule` with `@Global()` decorator.

## GraphQL Schema

### docs.graphql

```graphql
type Doc {
  id: ID!
  title: String!
  content: String
  createdAt: DateTime!
  updatedAt: DateTime!
  createdBy: User!
  updatedBy: User!
}

input CreateDocInput {
  title: String
  createdById: String!
}

input UpdateDocInput {
  title: String
  content: String
  updatedById: String
}

type Query {
  docs: [Doc!]!
  doc(id: ID!): Doc
}

type Mutation {
  createDoc(input: CreateDocInput!): Doc!
  updateDoc(id: ID!, input: UpdateDocInput!): Doc!
  deleteDoc(id: ID!): Doc!
}
```

### users.graphql

```graphql
type User {
  id: ID!
  name: String!
  avatarUrl: String
  role: String!
  createdAt: DateTime!
}

type Query {
  users: [User!]!
  user(id: ID!): User
}
```

## GraphQLModule Setup (app.module.ts)

```typescript
GraphQLModule.forRoot<ApolloDriverConfig>({
  driver: ApolloDriver,
  typePaths: ['./**/*.graphql'],  // schema-first, load all .graphql files
  definitions: {
    path: join(process.cwd(), 'src/graphql.ts'),  // auto-generate TS types
    outputAs: 'class',
  },
})
```

This auto-generates `src/graphql.ts` with TypeScript types from the `.graphql` schema files — same pattern as Gamma's `yarn generate-typings`.

## DocsModule

### DocsResolver

`@Resolver('Doc')`

```typescript
@Query('docs')
findAll() → Doc[] (with user relations, ordered by updatedAt desc)

@Query('doc')
findOne(@Args('id') id: string) → Doc (with user relations)

@Mutation('createDoc')
create(@Args('input') input: CreateDocInput) → Doc

@Mutation('updateDoc')
update(@Args('id') id: string, @Args('input') input: UpdateDocInput) → Doc

@Mutation('deleteDoc')
remove(@Args('id') id: string) → Doc
```

### DocsController (REST — ydoc endpoints only)

`@Controller('api/docs')`

Hocuspocus uses REST for ydoc binary data — doesn't need GraphQL complexity.

| Method | Route | Description | Request Body | Response |
|--------|-------|-------------|-------------|----------|
| GET | `/api/docs/:id/ydoc` | Get Yjs state | — | `{ ydoc: base64 string }` |
| PUT | `/api/docs/:id/ydoc` | Save Yjs state | `{ ydoc: base64 string }` | `{ saved: true }` |

### DocsService

- `findAll()` — `prisma.doc.findMany({ include: { createdBy, updatedBy }, orderBy: { updatedAt: 'desc' } })`
- `findOne(id)` — `prisma.doc.findUnique({ where: { id }, include: { createdBy, updatedBy } })`
- `create(input)` — `prisma.doc.create({ data: { title, createdById, updatedById: createdById } })`
- `update(id, input)` — `prisma.doc.update({ where: { id }, data: { ...input } })`
- `remove(id)` — `prisma.doc.delete({ where: { id } })`
- `getYdoc(id)` — return base64-encoded ydoc bytes
- `saveYdoc(id, ydocBase64)` — save decoded bytes to ydoc field

## UsersModule

### UsersResolver

`@Resolver('User')`

```typescript
@Query('users')
findAll() → User[]

@Query('user')
findOne(@Args('id') id: string) → User
```

### UsersService

- `findAll()` — `prisma.user.findMany()`
- `findOne(id)` — `prisma.user.findUnique({ where: { id } })`

## Seed Script

`prisma/seed.ts` — run via `npx prisma db seed`

### Users

```typescript
const users = [
  { id: 'user-jordan', name: 'Jordan', avatarUrl: null, role: 'engineer' },
  { id: 'user-alex', name: 'Alex', avatarUrl: null, role: 'designer' },
  { id: 'user-sam', name: 'Sam', avatarUrl: null, role: 'pm' },
  { id: 'user-riley', name: 'Riley', avatarUrl: null, role: 'engineer' },
]
```

### Docs (5–10 with real content)

Use realistic TipTap JSON content. Each doc should have meaningful text with headings, paragraphs, lists, and some formatting. Content should tell a story about a fictional product team.

1. **"Product Roadmap Q1"** — by Sam (PM). Headings, bullet lists, bold text. Goals, milestones, team assignments.
2. **"API Design Principles"** — by Jordan (engineer). Technical content, code blocks, numbered lists. RESTful conventions, naming, error handling.
3. **"Meeting Notes: Project Kickoff"** — by Riley (engineer). Casual tone, action items with bold names, nested bullets.
4. **"Brand Guidelines"** — by Alex (designer). Short paragraphs, specific color/font terminology, headings per section.
5. **"Onboarding Checklist"** — by Jordan (engineer). Numbered list, links, sub-tasks.
6. **"Incident Postmortem: API Outage"** — by Riley (engineer). Timeline, root cause, action items. H2 sections.
7. **"Q1 Retrospective"** — by Sam (PM). What went well, what didn't, action items.

All docs should have varied `updatedAt` timestamps (spread over past 2 weeks) for realistic dashboard sorting.

## main.ts

```typescript
async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  app.enableCors({ origin: 'http://localhost:3000', credentials: true })
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }))
  await app.listen(3001)
}
bootstrap()
```

## Tests

Include 1-2 example tests to show the pattern:

```
docs/
  docs.controller.spec.ts    # Test list + create endpoints
```

Use NestJS testing module with `@nestjs/testing`. Mock PrismaService.

## package.json scripts

```json
{
  "start:dev": "nest start --watch",
  "build": "nest build",
  "seed": "npx prisma db seed",
  "prisma:generate": "npx prisma generate",
  "prisma:migrate": "npx prisma migrate dev",
  "test": "jest"
}
```
