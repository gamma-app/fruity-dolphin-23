import { mergeAttributes, Node } from '@tiptap/core'
import { ReactNodeViewRenderer } from '@tiptap/react'

import { BackgroundType } from '../../styles/types'
import { CardNodeView } from './CardNodeView'
import { CARD_CONTENT_CLASS, CARD_NODE_NAME, CARD_WRAPPER_CLASS } from './constants'
import { CardAttributes } from './types'

const DEFAULT_BACKGROUND = {
  type: BackgroundType.NONE,
}

const configureJSONAttribute = (name: string) => ({
  parseHTML: (element: HTMLElement) => {
    const val = element.getAttribute(`data-${name}`)
    if (!val) return undefined
    try {
      return JSON.parse(val)
    } catch {
      return undefined
    }
  },
  renderHTML: (attributes: Record<string, unknown>) => {
    const val = attributes[name]
    if (!val || (typeof val === 'object' && Object.keys(val as object).length === 0)) return {}
    return { [`data-${name}`]: JSON.stringify(val) }
  },
})

/**
 * Card node — the primary structural element of a Gamma document.
 * Each card is a slide-like section with its own background, container styling,
 * and layout. Cards contain content blocks (paragraphs, headings, etc.) either
 * directly or via CardLayoutItems (body/accent areas).
 */
export const Card = Node.create({
  name: CARD_NODE_NAME,
  content: '(block | cardBlock)+ | cardLayoutItemGroup{1,2}',
  group: 'cardBlock',
  defining: false,
  isolating: true,
  selectable: false,
  draggable: true,

  addNodeView() {
    return ReactNodeViewRenderer(CardNodeView)
  },

  addOptions() {
    return {
      isStatic: false,
    }
  },

  addAttributes() {
    return {
      id: {
        default: null,
      },
      previewContent: {
        default: null,
      },
      background: {
        default: DEFAULT_BACKGROUND,
        ...configureJSONAttribute('background'),
      },
      container: {
        default: {},
        ...configureJSONAttribute('container'),
      },
      cardSize: {
        default: 'default',
        parseHTML(element: HTMLElement) {
          return element.getAttribute('card-size') || 'default'
        },
      },
      cardFormat: {
        default: '16:9',
        parseHTML(element: HTMLElement) {
          return element.getAttribute('data-card-format') || '16:9'
        },
        renderHTML(attributes: Record<string, unknown>) {
          return {
            'data-card-format': attributes.cardFormat,
          }
        },
      },
      layout: {
        default: 'blank',
        parseHTML(element: HTMLElement) {
          return (
            element.getAttribute('image-layout') ||
            element.getAttribute('layout') ||
            'blank'
          )
        },
      },
      layoutTemplateColumns: {
        default: null,
        parseHTML(element: HTMLElement) {
          return element.getAttribute('layout-template-columns') || null
        },
        renderHTML(attributes: Record<string, unknown>) {
          return {
            'layout-template-columns': attributes.layoutTemplateColumns,
          }
        },
      },
      layoutTemplateRows: {
        default: null,
        parseHTML(element: HTMLElement) {
          return element.getAttribute('layout-template-rows') || null
        },
        renderHTML(attributes: Record<string, unknown>) {
          return {
            'layout-template-rows': attributes.layoutTemplateRows,
          }
        },
      },
      verticalAlign: {
        default: null,
        parseHTML(element: HTMLElement) {
          return element.getAttribute('vertical-align')
        },
        renderHTML(attributes: Record<string, unknown>) {
          return {
            'vertical-align': attributes.verticalAlign,
          }
        },
      },
      fontScale: {
        default: null,
      },
      hidden: {
        default: false,
      },
    }
  },

  parseHTML() {
    return [
      {
        tag: 'div[class=gamma-card]',
      },
      {
        tag: 'section',
      },
    ]
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', mergeAttributes(HTMLAttributes, { class: 'gamma-card' }), 0]
  },
})
