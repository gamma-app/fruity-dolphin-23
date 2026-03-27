export class UpdateCardInput {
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
