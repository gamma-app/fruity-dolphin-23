import { Injectable, Logger } from '@nestjs/common'

import { PrismaService } from '../db/prisma.service'

type CardFromDoc = {
  id: string
  docId: string
  title: string | null
  content: unknown
  text: string | null
  depth: number
  position: number
  parentId: string | null
  hash: string | null
  archived: boolean
  createdTime: Date
  updatedTime: Date
}

/**
 * CardsService extracts card data from the TipTap/Yjs document content.
 * Cards are NOT separate database rows — they are nodes within the document JSON.
 * This service parses the document content to extract card information for querying.
 */
@Injectable()
export class CardsService {
  private readonly logger: Logger = new Logger(CardsService.name)

  constructor(private readonly prisma: PrismaService) {}

  /**
   * Extract cards from a document's content JSON.
   */
  async getCardsForDoc(docId: string): Promise<CardFromDoc[]> {
    const doc = await this.prisma.doc.findUnique({
      where: { id: docId },
    })

    if (!doc || !doc.content) {
      return []
    }

    try {
      const content = JSON.parse(doc.content)
      return this.extractCardsFromContent(content, docId, doc.createdAt, doc.updatedAt)
    } catch (error) {
      this.logger.error(`Failed to parse content for doc ${docId}:`, error)
      return []
    }
  }

  /**
   * Walk the TipTap document JSON and extract card nodes.
   */
  private extractCardsFromContent(
    content: { type: string; content?: unknown[]; attrs?: Record<string, unknown> },
    docId: string,
    createdAt: Date,
    updatedAt: Date,
    depth = 0,
    parentId: string | null = null,
  ): CardFromDoc[] {
    const cards: CardFromDoc[] = []

    if (!content.content || !Array.isArray(content.content)) {
      return cards
    }

    let position = 0
    for (const node of content.content) {
      const typedNode = node as { type: string; content?: unknown[]; attrs?: Record<string, unknown> }
      if (typedNode.type === 'card') {
        const cardId = (typedNode.attrs?.id as string) || `card-${position}`
        const title = this.extractCardTitle(typedNode)
        const text = this.extractCardText(typedNode)

        cards.push({
          id: cardId,
          docId,
          title,
          content: typedNode,
          text,
          depth,
          position,
          parentId,
          hash: null,
          archived: false,
          createdTime: createdAt,
          updatedTime: updatedAt,
        })

        // Recurse into nested cards
        const nestedCards = this.extractCardsFromContent(
          typedNode,
          docId,
          createdAt,
          updatedAt,
          depth + 1,
          cardId,
        )
        cards.push(...nestedCards)

        position++
      }
    }

    return cards
  }

  /**
   * Extract the title from a card node — first heading found.
   */
  private extractCardTitle(
    node: { type: string; content?: unknown[]; attrs?: Record<string, unknown> },
  ): string | null {
    if (!node.content) return null

    for (const child of node.content) {
      const typedChild = child as { type: string; content?: unknown[]; attrs?: Record<string, unknown> }

      // Check cardLayoutItems for headings inside them
      if (typedChild.type === 'cardLayoutItem') {
        const title = this.extractCardTitle(typedChild)
        if (title) return title
      }

      if (typedChild.type === 'heading') {
        return this.extractTextFromNode(typedChild)
      }
    }

    return null
  }

  /**
   * Extract all plain text from a card node.
   */
  private extractCardText(
    node: { type: string; content?: unknown[]; text?: string },
  ): string {
    if (node.text) return node.text
    if (!node.content) return ''

    return node.content
      .map((child) => this.extractCardText(child as { type: string; content?: unknown[]; text?: string }))
      .join(' ')
      .trim()
  }

  /**
   * Extract text content from a node.
   */
  private extractTextFromNode(
    node: { type: string; content?: unknown[]; text?: string },
  ): string {
    if (node.text) return node.text
    if (!node.content) return ''

    return node.content
      .map((child) => this.extractTextFromNode(child as { type: string; content?: unknown[]; text?: string }))
      .join('')
  }
}
