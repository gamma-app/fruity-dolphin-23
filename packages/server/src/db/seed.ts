import { PrismaClient } from '@prisma/client'
import * as Y from 'yjs'

const prisma = new PrismaClient()

// --- Yjs conversion ---

function jsonToYFragment(fragment: Y.XmlFragment, nodes: any[]) {
  for (const node of nodes) {
    if (node.type === 'text') {
      const ytext = new Y.XmlText()
      // Push first so the text node is attached to the doc
      fragment.push([ytext])
      const attrs: Record<string, any> = {}
      if (node.marks) {
        for (const mark of node.marks) {
          attrs[mark.type] = mark.attrs || true
        }
      }
      ytext.insert(0, node.text, attrs)
    } else {
      const element = new Y.XmlElement(node.type)
      // Push first so it's attached to the doc before setting attrs/children
      fragment.push([element])
      if (node.attrs) {
        for (const [key, value] of Object.entries(node.attrs)) {
          element.setAttribute(key, value as any)
        }
      }
      if (node.content) {
        jsonToYFragment(element, node.content)
      }
    }
  }
}

function contentToYdocBuffer(contentJson: string): Buffer {
  const doc = JSON.parse(contentJson)
  const ydoc = new Y.Doc()
  const fragment = ydoc.getXmlFragment('default')
  ydoc.transact(() => {
    if (doc.content) {
      jsonToYFragment(fragment, doc.content)
    }
  })
  return Buffer.from(Y.encodeStateAsUpdate(ydoc))
}

const users = [
  { id: 'user-jordan', name: 'Jordan', avatarUrl: null, role: 'engineer' },
  { id: 'user-alex', name: 'Alex', avatarUrl: null, role: 'designer' },
  { id: 'user-sam', name: 'Sam', avatarUrl: null, role: 'pm' },
  { id: 'user-riley', name: 'Riley', avatarUrl: null, role: 'engineer' },
]

// --- TipTap JSON helpers ---

const tiptap = (cards: object[]) =>
  JSON.stringify({ type: 'doc', content: cards })

const card = (
  id: string,
  content: object[],
  opts: {
    layout?: string
    background?: object
    container?: object
    cardFormat?: string
  } = {},
) => ({
  type: 'card',
  attrs: {
    id,
    layout: opts.layout || 'blank',
    cardSize: 'default',
    cardFormat: opts.cardFormat || '16:9',
    background: opts.background || { type: 'none' },
    container: opts.container || {},
    previewContent: null,
    layoutTemplateColumns: null,
    layoutTemplateRows: null,
    verticalAlign: null,
    fontScale: null,
    hidden: false,
  },
  content:
    opts.layout && opts.layout !== 'blank'
      ? [
          {
            type: 'cardLayoutItem',
            attrs: { itemId: 'body' },
            content,
          },
        ]
      : content,
})

const h = (level: number, text: string) => ({
  type: 'heading',
  attrs: { level },
  content: [{ type: 'text', text }],
})
const p = (...content: (string | object)[]) => ({
  type: 'paragraph',
  content: content.map((c) =>
    typeof c === 'string' ? { type: 'text', text: c } : c,
  ),
})
const bold = (text: string) => ({
  type: 'text',
  text,
  marks: [{ type: 'bold' }],
})
const italic = (text: string) => ({
  type: 'text',
  text,
  marks: [{ type: 'italic' }],
})
const code = (text: string) => ({
  type: 'text',
  text,
  marks: [{ type: 'code' }],
})
const bullet = (items: object[][]) => ({
  type: 'bulletList',
  content: items.map((content) => ({
    type: 'listItem',
    content: [{ type: 'paragraph', content }],
  })),
})
const ordered = (items: object[][]) => ({
  type: 'orderedList',
  attrs: { start: 1 },
  content: items.map((content) => ({
    type: 'listItem',
    content: [{ type: 'paragraph', content }],
  })),
})
const codeBlock = (language: string, text: string) => ({
  type: 'codeBlock',
  attrs: { language },
  content: [{ type: 'text', text }],
})

const daysAgo = (n: number) => new Date(Date.now() - n * 24 * 60 * 60 * 1000)

const docs = [
  {
    id: 'doc-roadmap',
    title: 'Product Roadmap Q1',
    createdById: 'user-sam',
    updatedById: 'user-sam',
    createdAt: daysAgo(14),
    updatedAt: daysAgo(1),
    titleCardId: 'roadmap-title',
    content: tiptap([
      card('roadmap-title', [
        h(1, 'Product Roadmap Q1 2026'),
        p('This document outlines our key objectives and milestones for Q1. All dates are tentative and subject to change based on engineering capacity.'),
      ]),
      card('roadmap-goals', [
        h(2, 'Goals'),
        bullet([
          [bold('Launch collaborative editing'), { type: 'text', text: ' — real-time multi-user document editing with conflict resolution' }],
          [bold('Redesign dashboard'), { type: 'text', text: ' — new card-based layout with recent docs, favorites, and team activity' }],
          [bold('API v2 rollout'), { type: 'text', text: ' — migrate all clients to the new REST API with improved pagination and filtering' }],
        ]),
      ]),
      card('roadmap-milestones', [
        h(2, 'Milestones'),
        ordered([
          [bold('Jan 15'), { type: 'text', text: ': Collaborative editing alpha (internal dogfooding)' }],
          [bold('Feb 1'), { type: 'text', text: ': Dashboard redesign mockups approved' }],
          [bold('Feb 15'), { type: 'text', text: ': API v2 beta available to partners' }],
          [bold('Mar 1'), { type: 'text', text: ': Collaborative editing beta (external testers)' }],
          [bold('Mar 15'), { type: 'text', text: ': Full public launch of all Q1 features' }],
        ]),
      ]),
      card('roadmap-teams', [
        h(2, 'Team Assignments'),
        bullet([
          [bold('Jordan + Riley'), { type: 'text', text: ': Collaborative editing backend (Yjs, WebSocket server, conflict resolution)' }],
          [bold('Alex'), { type: 'text', text: ': Dashboard redesign (Figma mockups, component library updates)' }],
          [bold('Sam'), { type: 'text', text: ': Stakeholder communication, sprint planning, API v2 spec review' }],
        ]),
        p(italic('Last updated by Sam on March 23rd.')),
      ]),
    ]),
  },
  {
    id: 'doc-api-design',
    title: 'API Design Principles',
    createdById: 'user-jordan',
    updatedById: 'user-jordan',
    createdAt: daysAgo(12),
    updatedAt: daysAgo(2),
    titleCardId: 'api-title',
    content: tiptap([
      card('api-title', [
        h(1, 'API Design Principles'),
        p('A living document capturing our conventions for building and maintaining RESTful APIs. Follow these patterns for all new endpoints.'),
      ]),
      card('api-urls', [
        h(2, 'URL Structure'),
        p('Use plural nouns for resources. Nest sub-resources under their parent when there is a clear ownership relationship.'),
        codeBlock('text', 'GET    /api/docs\nGET    /api/docs/:id\nPOST   /api/docs\nPUT    /api/docs/:id\nDELETE /api/docs/:id\nGET    /api/docs/:id/comments'),
      ]),
      card('api-naming', [
        h(2, 'Naming Conventions'),
        bullet([
          [{ type: 'text', text: 'Use ' }, code('camelCase'), { type: 'text', text: ' for JSON fields: ' }, code('createdAt'), { type: 'text', text: ', ' }, code('updatedById')],
          [{ type: 'text', text: 'Use ' }, code('kebab-case'), { type: 'text', text: ' for URL paths: ' }, code('/api/team-members')],
          [{ type: 'text', text: 'Use ' }, code('UPPER_SNAKE_CASE'), { type: 'text', text: ' for environment variables: ' }, code('DATABASE_URL')],
        ]),
      ]),
      card('api-errors', [
        h(2, 'Error Handling'),
        p('All errors should return a consistent shape with ', code('statusCode'), ', ', code('message'), ', and ', code('error'), ' fields.'),
        codeBlock('json', '{\n  "statusCode": 404,\n  "message": "Document not found",\n  "error": "Not Found"\n}'),
      ]),
    ]),
  },
  {
    id: 'doc-kickoff',
    title: 'Meeting Notes: Project Kickoff',
    createdById: 'user-riley',
    updatedById: 'user-riley',
    createdAt: daysAgo(13),
    updatedAt: daysAgo(5),
    titleCardId: 'kickoff-title',
    content: tiptap([
      card('kickoff-title', [
        h(1, 'Project Kickoff — Collaborative Editing'),
        p(italic('March 11, 2026 — Attendees: Jordan, Alex, Sam, Riley')),
      ]),
      card('kickoff-summary', [
        h(2, 'Summary'),
        p('We kicked off the collaborative editing project. The goal is to let multiple users edit the same document simultaneously, with changes syncing in real time. We\'re using Yjs as the CRDT library and Hocuspocus as the WebSocket server.'),
      ]),
      card('kickoff-decisions', [
        h(2, 'Key Decisions'),
        bullet([
          [bold('CRDT library: '), { type: 'text', text: 'Yjs — battle-tested, good TipTap integration, active community' }],
          [bold('WebSocket server: '), { type: 'text', text: 'Hocuspocus — built specifically for Yjs + TipTap, handles auth and persistence hooks' }],
          [bold('Persistence strategy: '), { type: 'text', text: 'Store Yjs binary state in the database, debounce writes to every 5 seconds' }],
          [bold('Conflict resolution: '), { type: 'text', text: 'Yjs handles this automatically via CRDTs — no manual merge logic needed' }],
        ]),
      ], { cardFormat: 'auto' }),
      card('kickoff-actions', [
        h(2, 'Action Items'),
        bullet([
          [bold('Jordan'), { type: 'text', text: ' — Set up Hocuspocus server package with onStoreDocument and onLoadDocument hooks' }],
          [bold('Riley'), { type: 'text', text: ' — Add ydoc binary column to Prisma schema, build save/load endpoints' }],
          [bold('Alex'), { type: 'text', text: ' — Design cursor presence UI (colored cursors, user avatars)' }],
          [bold('Sam'), { type: 'text', text: ' — Write up the technical spec and share with stakeholders by Friday' }],
        ]),
      ]),
    ]),
  },
  {
    id: 'doc-brand',
    title: 'Brand Guidelines',
    createdById: 'user-alex',
    updatedById: 'user-alex',
    createdAt: daysAgo(10),
    updatedAt: daysAgo(3),
    titleCardId: 'brand-title',
    content: tiptap([
      card('brand-title', [
        h(1, 'Brand Guidelines'),
        p('This document defines the visual identity for our product. All UI work should reference these guidelines to ensure consistency across surfaces.'),
      ]),
      card('brand-colors', [
        h(2, 'Color Palette'),
        p(bold('Primary: '), 'Indigo 600 (#4F46E5) — used for buttons, links, and active states.'),
        p(bold('Secondary: '), 'Slate 700 (#334155) — used for body text and secondary UI elements.'),
        p(bold('Accent: '), 'Amber 400 (#FBBF24) — used sparingly for highlights, badges, and notifications.'),
        p(bold('Background: '), 'White (#FFFFFF) for main content areas, Slate 50 (#F8FAFC) for sidebars and panels.'),
      ]),
      card('brand-typography', [
        h(2, 'Typography'),
        p('We use ', bold('Inter'), ' as our primary typeface. It\'s clean, highly legible, and works well at all sizes.'),
        bullet([
          [bold('Headings: '), { type: 'text', text: 'Inter Semi-Bold, sizes 24/20/16px for H1/H2/H3' }],
          [bold('Body: '), { type: 'text', text: 'Inter Regular, 14px with 1.6 line-height' }],
          [bold('Monospace: '), { type: 'text', text: 'JetBrains Mono for code blocks and inline code, 13px' }],
        ]),
      ]),
    ]),
  },
  {
    id: 'doc-onboarding',
    title: 'Onboarding Checklist',
    createdById: 'user-jordan',
    updatedById: 'user-sam',
    createdAt: daysAgo(11),
    updatedAt: daysAgo(4),
    titleCardId: 'onboard-title',
    content: tiptap([
      card('onboard-title', [
        h(1, 'New Engineer Onboarding Checklist'),
        p('Welcome to the team! Work through this checklist during your first week. Reach out to your onboarding buddy if you get stuck on anything.'),
      ]),
      card('onboard-day1', [
        h(2, 'Day 1: Access & Setup'),
        ordered([
          [{ type: 'text', text: 'Get added to the GitHub organization and request access to all relevant repos' }],
          [{ type: 'text', text: 'Set up your local development environment (see ' }, code('README.md'), { type: 'text', text: ' in the monorepo)' }],
          [{ type: 'text', text: 'Install recommended VS Code extensions: ESLint, Prettier, Prisma, GitLens' }],
          [{ type: 'text', text: 'Join Slack channels: #engineering, #deploys, #incidents, #random' }],
        ]),
      ]),
      card('onboard-day2', [
        h(2, 'Day 2: Codebase Orientation'),
        ordered([
          [{ type: 'text', text: 'Read the architecture overview document in Notion' }],
          [{ type: 'text', text: 'Run the full test suite locally and make sure everything passes' }],
          [{ type: 'text', text: 'Deploy the app to the staging environment using the deploy script' }],
          [{ type: 'text', text: 'Pair with your buddy on a small bug fix to learn the PR workflow' }],
        ]),
      ]),
      card('onboard-day3', [
        h(2, 'Day 3-5: First Contribution'),
        ordered([
          [{ type: 'text', text: 'Pick a "good first issue" from the backlog' }],
          [{ type: 'text', text: 'Write a brief design doc if the change touches more than one module' }],
          [{ type: 'text', text: 'Submit your first PR — tag your buddy and one other engineer for review' }],
          [{ type: 'text', text: 'Write or update tests for any code you change' }],
        ]),
        p(italic('Tip: Don\'t hesitate to ask questions. Nobody expects you to know everything on day one.')),
      ]),
    ]),
  },
  {
    id: 'doc-postmortem',
    title: 'Incident Postmortem: API Outage',
    createdById: 'user-riley',
    updatedById: 'user-jordan',
    createdAt: daysAgo(7),
    updatedAt: daysAgo(1),
    titleCardId: 'postmortem-title',
    content: tiptap([
      card('postmortem-title', [
        h(1, 'Incident Postmortem: API Outage (March 17, 2026)'),
        p(bold('Severity: '), 'SEV-1 — Full API outage for 23 minutes'),
        p(bold('Impact: '), 'All users unable to load or save documents. Approximately 1,200 users affected.'),
      ]),
      card('postmortem-timeline', [
        h(2, 'Timeline'),
        bullet([
          [bold('14:32'), { type: 'text', text: ' — Monitoring alerts fire: API response times spike to 30s+, error rate exceeds 50%' }],
          [bold('14:35'), { type: 'text', text: ' — On-call engineer (Riley) acknowledges alert, begins investigation' }],
          [bold('14:38'), { type: 'text', text: ' — Root cause identified: a database migration added a full-table lock on the docs table' }],
          [bold('14:42'), { type: 'text', text: ' — Decision made to roll back the migration rather than wait for it to complete' }],
          [bold('14:48'), { type: 'text', text: ' — Migration rolled back, database lock released' }],
          [bold('14:55'), { type: 'text', text: ' — API response times return to normal, error rate drops to 0%' }],
        ]),
      ], { cardFormat: 'auto' }),
      card('postmortem-root-cause', [
        h(2, 'Root Cause'),
        p('A schema migration added an index to the ', code('docs.content'), ' column. On SQLite this requires rewriting the entire table, which acquired an exclusive lock. With ~50k rows and large JSON content fields, this took longer than expected and blocked all reads and writes.'),
      ]),
      card('postmortem-actions', [
        h(2, 'Action Items'),
        ordered([
          [bold('Jordan'), { type: 'text', text: ': Add a pre-deploy check that estimates migration duration and warns if > 10s' }],
          [bold('Riley'), { type: 'text', text: ': Write a runbook for database migration rollbacks' }],
          [{ type: 'text', text: 'Schedule all schema migrations during low-traffic windows (before 9am or after 6pm)' }],
          [{ type: 'text', text: 'Add migration duration to CI pipeline output so reviewers can see expected impact' }],
        ]),
      ]),
    ]),
  },
  {
    id: 'doc-retro',
    title: 'Q1 Retrospective',
    createdById: 'user-sam',
    updatedById: 'user-sam',
    createdAt: daysAgo(3),
    updatedAt: daysAgo(0),
    titleCardId: 'retro-title',
    content: tiptap([
      card('retro-title', [
        h(1, 'Q1 2026 Retrospective'),
        p('Reflecting on what worked, what didn\'t, and what we want to change going into Q2. Thanks everyone for the candid feedback.'),
      ]),
      card('retro-good', [
        h(2, 'What Went Well'),
        bullet([
          [{ type: 'text', text: 'Collaborative editing shipped on time — the Yjs integration was smoother than expected' }],
          [{ type: 'text', text: 'Team velocity increased by ~20% after we moved to 1-week sprints' }],
          [{ type: 'text', text: 'Zero SEV-1 incidents after the API outage (knocked on wood). The postmortem process is working.' }],
          [{ type: 'text', text: 'Alex\'s dashboard redesign got great feedback from beta users — NPS score went from 32 to 51' }],
        ]),
      ]),
      card('retro-bad', [
        h(2, 'What Didn\'t Go Well'),
        bullet([
          [{ type: 'text', text: 'API v2 migration is behind schedule — underestimated the effort to support backward compatibility' }],
          [{ type: 'text', text: 'Too many meetings in the middle of the day — hard to find focus time for deep work' }],
          [{ type: 'text', text: 'Test coverage dropped from 78% to 71% as we rushed to hit the March deadline' }],
          [{ type: 'text', text: 'Documentation fell behind — several new endpoints have no API docs yet' }],
        ]),
      ]),
      card('retro-actions', [
        h(2, 'Action Items for Q2'),
        ordered([
          [{ type: 'text', text: 'Implement "no meeting Wednesdays" to protect focus time' }],
          [bold('Jordan'), { type: 'text', text: ': Set up automated API doc generation from our DTOs' }],
          [bold('Sam'), { type: 'text', text: ': Revise the sprint planning process to include a "tech debt budget" (20% of capacity)' }],
          [{ type: 'text', text: 'Add test coverage thresholds to CI — PRs that drop coverage below 75% should fail' }],
          [bold('Riley'), { type: 'text', text: ': Create a shared component library to reduce duplicated UI code across features' }],
        ]),
        p(italic('Next retro scheduled for end of Q2. Let\'s keep up the momentum!')),
      ]),
    ]),
  },
]

async function main() {
  console.log('Seeding database...')

  for (const user of users) {
    await prisma.user.upsert({
      where: { id: user.id },
      update: user,
      create: user,
    })
  }
  console.log(`Seeded ${users.length} users`)

  for (const doc of docs) {
    const ydoc = contentToYdocBuffer(doc.content)
    const data = { ...doc, ydoc }
    await prisma.doc.upsert({
      where: { id: doc.id },
      update: data,
      create: data,
    })
  }
  console.log(`Seeded ${docs.length} docs (with ydoc binary data)`)

  // Verify ydoc integrity
  for (const doc of docs) {
    const saved = await prisma.doc.findUnique({ where: { id: doc.id }, select: { ydoc: true } })
    if (saved?.ydoc) {
      const vdoc = new Y.Doc()
      Y.applyUpdate(vdoc, new Uint8Array(saved.ydoc))
      const frag = vdoc.getXmlFragment('default')
      const parsed = JSON.parse(doc.content)
      const expected = parsed.content?.length ?? 0
      const status = frag.length === expected ? '✓' : '✗ MISMATCH'
      console.log(`  ${status} ${doc.id}: ${frag.length} top-level nodes (expected ${expected})`)
    }
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
