import { Node } from '@tiptap/core'

/**
 * Custom Document node that only allows card-based content.
 * In Gamma, the document structure is: doc > card+ (each card contains blocks).
 * All content must live inside card nodes.
 */
export const Document = Node.create({
  name: 'doc',
  topNode: true,
  content: 'cardBlock+',
})
