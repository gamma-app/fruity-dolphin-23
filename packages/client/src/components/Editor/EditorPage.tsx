import React, { useState, useCallback } from 'react'
import { Flex, Box, Spinner, Center } from '@chakra-ui/react'
import { Editor } from '@tiptap/react'
import { useQuery } from '@apollo/client'
import { GET_DOC } from '../../graphql/docs'
import { useHocuspocus } from '../../hooks/useHocuspocus'
import { useSaveStatus } from '../../hooks/useSaveStatus'
import { useDocOutline } from '../../hooks/useDocOutline'
import TopBar from './TopBar'
import TiptapEditor from './TiptapEditor'
import OutlinePanel from './OutlinePanel'

interface EditorPageProps {
  docId: string
}

const EditorPage: React.FC<EditorPageProps> = ({ docId }) => {
  const [editor, setEditor] = useState<Editor | null>(null)
  const { data, loading } = useQuery(GET_DOC, { variables: { id: docId } })
  const { ydoc, status, isSynced } = useHocuspocus({ docId })
  const saveInfo = useSaveStatus(status, isSynced)
  const headings = useDocOutline(editor)

  const handleEditorReady = useCallback((e: Editor | null) => {
    setEditor(e)
  }, [])

  if (loading) {
    return (
      <Center h="100vh">
        <Spinner size="lg" color="deepocean.500" />
      </Center>
    )
  }

  const doc = data?.doc

  return (
    <Flex direction="column" h="100vh">
      <TopBar
        docId={docId}
        title={doc?.title || ''}
        saveInfo={saveInfo}
        editor={editor}
        doc={doc}
      />
      <Flex id="doc-main" flex={1} overflow="hidden" position="relative">
        <Box flex={1} overflowY="auto" overflowX="hidden" bg="gray.50">
          {isSynced ? (
            <TiptapEditor
              ydoc={ydoc}
              isSynced={isSynced}
              onEditorReady={handleEditorReady}
            />
          ) : (
            <Center h="100%">
              <Spinner size="lg" color="deepocean.500" />
            </Center>
          )}
        </Box>

        <OutlinePanel headings={headings} editor={editor} />
      </Flex>
    </Flex>
  )
}

export default EditorPage
