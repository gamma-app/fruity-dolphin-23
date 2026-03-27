import { mergeAttributes, Node } from '@tiptap/core'

export const CardLayoutItem = Node.create({
  name: 'cardLayoutItem',
  group: 'cardLayoutItemGroup',
  content: '(block | cardBlock)+',
  selectable: false,
  draggable: false,
  isolating: true,

  addAttributes() {
    return {
      itemId: {
        default: 'body',
      },
      background: {
        default: null,
        parseHTML(element: HTMLElement) {
          const bg = element.getAttribute('data-background')
          if (!bg) return null
          try {
            return JSON.parse(bg)
          } catch {
            return null
          }
        },
        renderHTML(attributes: Record<string, unknown>) {
          if (!attributes.background) return {}
          return {
            'data-background': JSON.stringify(attributes.background),
          }
        },
      },
    }
  },

  parseHTML() {
    return [
      {
        tag: 'div[class=card-layout-item]',
      },
    ]
  },

  renderHTML({ HTMLAttributes }) {
    return [
      'div',
      mergeAttributes(HTMLAttributes, { class: 'card-layout-item' }),
      0,
    ]
  },
})
