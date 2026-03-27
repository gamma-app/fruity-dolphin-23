import StarterKit from '@tiptap/starter-kit'
import Collaboration from '@tiptap/extension-collaboration'
import Placeholder from '@tiptap/extension-placeholder'
import * as Y from 'yjs'

import { Document } from '../../../modules/tiptap_editor/extensions/Document'
import { Card } from '../../../modules/tiptap_editor/extensions/Card'
import { CardLayoutItem } from '../../../modules/tiptap_editor/extensions/Card/CardLayout/CardLayoutItem'

export const createExtensions = (ydoc: Y.Doc) => [
  StarterKit.configure({
    // Disable undo/redo — Collaboration provides its own via Yjs
    undoRedo: false,
    // Configure Link via StarterKit
    link: {
      openOnClick: false,
      HTMLAttributes: {
        rel: 'noopener noreferrer',
        target: '_blank',
      },
    },
    // Use custom Document that supports card-based content
    document: false,
  }),
  Document,
  Card,
  CardLayoutItem,
  Collaboration.configure({
    document: ydoc,
  }),
  Placeholder.configure({
    placeholder: 'Start typing...',
  }),
]
