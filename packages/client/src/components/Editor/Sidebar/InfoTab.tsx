import React from 'react'
import { Box, VStack, HStack, Text, Avatar } from '@chakra-ui/react'
import { Editor } from '@tiptap/react'

interface DocMeta {
  createdAt: string
  updatedAt: string
  createdBy: { id: string; name: string; avatarUrl: string | null }
  updatedBy: { id: string; name: string; avatarUrl: string | null }
}

interface InfoTabProps {
  doc: DocMeta | null
  editor: Editor | null
}

const formatDate = (dateStr: string): string =>
  new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })

const getWordCount = (editor: Editor | null): number => {
  if (!editor) return 0
  const text = editor.state.doc.textContent
  return text.trim() ? text.trim().split(/\s+/).length : 0
}

const InfoTab: React.FC<InfoTabProps> = ({ doc, editor }) => {
  if (!doc) return null

  return (
    <VStack spacing={4} align="stretch" p={4}>
      <Box>
        <Text fontSize="xs" color="gray.500" fontWeight="600" mb={1}>
          Created by
        </Text>
        <HStack spacing={2}>
          <Avatar
            size="xs"
            name={doc.createdBy.name}
            src={doc.createdBy.avatarUrl || undefined}
            bg="brand.500"
            color="white"
          />
          <Text fontSize="sm">{doc.createdBy.name}</Text>
        </HStack>
      </Box>

      <Box>
        <Text fontSize="xs" color="gray.500" fontWeight="600" mb={1}>
          Created at
        </Text>
        <Text fontSize="sm">{formatDate(doc.createdAt)}</Text>
      </Box>

      <Box>
        <Text fontSize="xs" color="gray.500" fontWeight="600" mb={1}>
          Last edited
        </Text>
        <Text fontSize="sm">{formatDate(doc.updatedAt)}</Text>
      </Box>

      <Box>
        <Text fontSize="xs" color="gray.500" fontWeight="600" mb={1}>
          Word count
        </Text>
        <Text fontSize="sm">{getWordCount(editor)}</Text>
      </Box>
    </VStack>
  )
}

export default InfoTab
