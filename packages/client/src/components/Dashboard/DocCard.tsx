import React from 'react'
import { Box, Text, Avatar, Flex, useDisclosure } from '@chakra-ui/react'
import { useRouter } from 'next/router'
import { getCardColor } from '../../utils/cardColors'
import DocCardMenu from './DocCardMenu'
import DeleteDocModal from './DeleteDocModal'
import RenameDocModal from './RenameDocModal'

interface Doc {
  id: string
  title: string
  updatedAt: string
  updatedBy: { id: string; name: string; avatarUrl: string | null }
}

interface DocCardProps {
  doc: Doc
  index: number
}

const formatRelativeTime = (dateStr: string): string => {
  const diff = Date.now() - new Date(dateStr).getTime()
  const minutes = Math.floor(diff / 60000)
  if (minutes < 1) return 'Just now'
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days < 30) return `${days}d ago`
  const months = Math.floor(days / 30)
  return `${months}mo ago`
}

const DocCard: React.FC<DocCardProps> = ({ doc, index }) => {
  const router = useRouter()
  const deleteModal = useDisclosure()
  const renameModal = useDisclosure()

  return (
    <>
      <Box
        borderRadius="lg"
        overflow="hidden"
        bg="white"
        border="1px solid"
        borderColor="gray.200"
        cursor="pointer"
        transition="all 0.15s"
        _hover={{ shadow: 'md', borderColor: 'gray.300' }}
        onClick={() => router.push(`/doc/${doc.id}`)}
        role="group"
      >
        <Box
          h="120px"
          bg="gray.100"
          position="relative"
          p={3}
        >
          <Avatar
            size="xs"
            name={doc.updatedBy?.name}
            src={doc.updatedBy?.avatarUrl || undefined}
            position="absolute"
            bottom={2}
            left={3}
            bg="brand.500"
            color="white"
          />
          <Box
            position="absolute"
            bottom={2}
            right={3}
            opacity={0}
            _groupHover={{ opacity: 1 }}
            transition="opacity 0.15s"
          >
            <DocCardMenu
              onRename={renameModal.onOpen}
              onDelete={deleteModal.onOpen}
            />
          </Box>
        </Box>

        <Box p={3}>
          <Text fontWeight="600" fontSize="sm" noOfLines={2} mb={1}>
            {doc.title || 'Untitled'}
          </Text>
          <Text fontSize="xs" color="gray.500">
            Edited {formatRelativeTime(doc.updatedAt)}
          </Text>
        </Box>
      </Box>

      <DeleteDocModal
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.onClose}
        docId={doc.id}
        docTitle={doc.title}
      />
      <RenameDocModal
        isOpen={renameModal.isOpen}
        onClose={renameModal.onClose}
        docId={doc.id}
        currentTitle={doc.title}
      />
    </>
  )
}

export default DocCard
