import React from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import { Box } from '@chakra-ui/react'
import * as Y from 'yjs'
import { createExtensions } from './extensions'
import EditorBubbleMenu from './EditorBubbleMenu'
import { useProsemirrorDevTools } from '../../hooks/useProsemirrorDevTools'

interface TiptapEditorProps {
  ydoc: Y.Doc
  isSynced: boolean
  onEditorReady?: (editor: ReturnType<typeof useEditor>) => void
}

const TiptapEditor: React.FC<TiptapEditorProps> = ({ ydoc, isSynced, onEditorReady }) => {
  const extensions = React.useMemo(() => createExtensions(ydoc), [ydoc])

  const editor = useEditor({
    immediatelyRender: false,
    extensions,
    editable: isSynced,
    editorProps: {
      attributes: {
        class: 'tiptap-editor',
      },
    },
  })

  useProsemirrorDevTools(editor)

  // Update editable state when sync status changes
  React.useEffect(() => {
    if (editor) {
      editor.setEditable(isSynced)
    }
  }, [editor, isSynced])

  // Expose editor to parent
  React.useEffect(() => {
    if (editor && onEditorReady) {
      onEditorReady(editor)
    }
  }, [editor, onEditorReady])

  return (
    <Box
      maxW="900px"
      mx="auto"
      py={8}
      px={4}
      minH="100%"
      sx={{
        '.tiptap-editor': {
          outline: 'none',
          minH: '400px',
          '& p': { mb: 2 },
          '& h1': { fontSize: '2xl', fontWeight: 'bold', mb: 3, mt: 6 },
          '& h2': { fontSize: 'xl', fontWeight: 'bold', mb: 2, mt: 5 },
          '& h3': { fontSize: 'lg', fontWeight: '600', mb: 2, mt: 4 },
          '& ul, & ol': { pl: 6, mb: 2 },
          '& li': { mb: 1 },
          '& code': { bg: 'gray.100', px: 1, borderRadius: 'sm', fontSize: 'sm' },
          '& pre': {
            bg: 'gray.900',
            color: 'gray.100',
            p: 4,
            borderRadius: 'md',
            mb: 3,
            overflow: 'auto',
          },
          '& a': { color: 'brand.500', textDecoration: 'underline' },
          '& .is-empty::before': {
            content: 'attr(data-placeholder)',
            color: 'gray.400',
            float: 'left',
            pointerEvents: 'none',
            height: 0,
          },
          // Card styling
          '& .card-wrapper': {
            position: 'relative',
            my: 6,
            borderRadius: 'lg',
            minH: '120px',
            bg: 'white',
            boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06)',
            border: '1px solid',
            borderColor: 'gray.100',
            transition: 'box-shadow 0.2s',
            '&:hover': {
              boxShadow: '0 4px 6px rgba(0,0,0,0.07), 0 2px 4px rgba(0,0,0,0.06)',
            },
          },
          '& .card-content': {
            p: 8,
            minH: '120px',
          },
          // Ensure NodeViewWrapper doesn't collapse
          '& [data-node-view-wrapper]': {
            display: 'block',
          },
          '& .card-layout-item': {
            minH: '80px',
          },
          '& .card-node-content': {
            minH: 0,
          },
        },
      }}
    >
      {editor && <EditorBubbleMenu editor={editor} />}
      <EditorContent editor={editor} />
    </Box>
  )
}

export default TiptapEditor
