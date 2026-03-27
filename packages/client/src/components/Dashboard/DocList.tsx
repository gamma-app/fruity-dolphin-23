import React from 'react'
import {
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  HStack,
  Avatar,
  Text,
  useDisclosure,
  Box,
} from '@chakra-ui/react'
import { useRouter } from 'next/router'
import DocCardMenu from './DocCardMenu'
import DeleteDocModal from './DeleteDocModal'
import RenameDocModal from './RenameDocModal'

interface Doc {
  id: string
  title: string
  updatedAt: string
  updatedBy: { id: string; name: string; avatarUrl: string | null }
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

const DocListRow: React.FC<{ doc: Doc }> = ({ doc }) => {
  const router = useRouter()
  const deleteModal = useDisclosure()
  const renameModal = useDisclosure()

  return (
    <>
      <Tr
        cursor="pointer"
        _hover={{ bg: 'gray.50' }}
        onClick={() => router.push(`/doc/${doc.id}`)}
        role="group"
      >
        <Td>
          <Text fontWeight="500" fontSize="sm">
            {doc.title || 'Untitled'}
          </Text>
        </Td>
        <Td>
          <Text fontSize="sm" color="gray.500">
            {formatRelativeTime(doc.updatedAt)}
          </Text>
        </Td>
        <Td>
          <HStack spacing={2}>
            <Avatar
              size="xs"
              name={doc.updatedBy?.name}
              src={doc.updatedBy?.avatarUrl || undefined}
              bg="brand.500"
              color="white"
            />
            <Text fontSize="sm" color="gray.600">
              {doc.updatedBy?.name}
            </Text>
          </HStack>
        </Td>
        <Td>
          <Box
            opacity={0}
            _groupHover={{ opacity: 1 }}
            transition="opacity 0.15s"
          >
            <DocCardMenu
              onRename={renameModal.onOpen}
              onDelete={deleteModal.onOpen}
            />
          </Box>
        </Td>
      </Tr>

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

const DocList: React.FC<{ docs: Doc[] }> = ({ docs }) => (
  <Table variant="simple" size="sm">
    <Thead>
      <Tr>
        <Th>Title</Th>
        <Th>Last edited</Th>
        <Th>Edited by</Th>
        <Th w="40px" />
      </Tr>
    </Thead>
    <Tbody>
      {docs.map((doc) => (
        <DocListRow key={doc.id} doc={doc} />
      ))}
    </Tbody>
  </Table>
)

export default DocList
