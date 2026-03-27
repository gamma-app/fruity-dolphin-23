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
  titleCardId: string | null
  titleCardHash: string | null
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

// Card types — cards are TipTap nodes within a document, not separate DB rows.
// The server extracts card data from the Yjs doc state for querying.

export type CardLayout = 'behind' | 'left' | 'top' | 'right' | 'blank'
export type CardSize = 'default' | 'full'
export type VerticalAlignment = 'top' | 'center' | 'bottom'

export enum BackgroundType {
  IMAGE = 'image',
  COLOR = 'color',
  GRADIENT = 'gradient',
  NONE = 'none',
}

export type BackgroundOptions = {
  type: BackgroundType
  source?: string
  inside?: boolean
  image?: {
    src?: string
    meta?: { width?: number; height?: number }
  }
  color?: { hex: string }
  gradient?: {
    type?: 'linear' | 'radial'
    angle?: number
    css?: string
  }
}

export enum ContainerEffect {
  SOLID = 'solid',
  FROSTED = 'frosted',
  FADED = 'faded',
  CLEAR = 'clear',
}

export type ContainerOptions = {
  isDark?: boolean
  effect?: ContainerEffect
  width?: 'sm' | 'md' | 'lg' | 'full'
  background?: BackgroundOptions
}

export type Card = {
  id: string
  docId: string
  title: string | null
  content: unknown // JSON
  text: string | null
  depth: number
  position: number
  parentId: string | null
  hash: string | null
  archived: boolean
  createdAt: string
  updatedAt: string
}

export type UpdateCardInput = {
  id: string
  docId: string
  title?: string
  content?: unknown
  text?: string
  position?: number
  depth?: number
  parentId?: string
  archived?: boolean
}
