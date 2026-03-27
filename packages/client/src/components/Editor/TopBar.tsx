import React from 'react'
import {
  Flex,
  HStack,
  IconButton,
  Button,
  Avatar,
  Box,
  Text,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuDivider,
  useDisclosure,
} from '@chakra-ui/react'
import { GammaLogoIconOnly } from '@interview/ui'
import {
  FiPlay,
  FiMoreHorizontal,
  FiChevronRight,
  FiSettings,
  FiClock,
  FiLayout,
  FiTrash2,
  FiX,
} from 'react-icons/fi'
import { useRouter } from 'next/router'
import { Editor } from '@tiptap/react'
import EditableTitle from './EditableTitle'
import UserPickerModal from '../UserPicker/UserPickerModal'
import PageSetupModal from './PageSetupModal'
import { useUser } from '../../context/UserContext'
import { SaveStatus } from '../../hooks/useSaveStatus'

interface DocData {
  id: string
  title: string
  createdAt: string
  updatedAt: string
  createdBy?: { id: string; name: string; avatarUrl?: string | null } | null
  updatedBy?: { id: string; name: string; avatarUrl?: string | null } | null
}

interface TopBarProps {
  docId: string
  title: string
  saveInfo: { status: SaveStatus; label: string; color: string }
  editor: Editor | null
  doc?: DocData | null
}

const formatDate = (timestamp: string): string => {
  try {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })
  } catch {
    return ''
  }
}

const TopBar: React.FC<TopBarProps> = ({ docId, title, saveInfo, editor, doc }) => {
  const router = useRouter()
  const { currentUser } = useUser()
  const pickerModal = useDisclosure()
  const pageSetupModal = useDisclosure()

  return (
    <>
      <Flex
        h="49px"
        px={3}
        align="center"
        borderBottom="1px solid"
        borderColor="gray.200"
        bg="white"
        flexShrink={0}
      >
        <HStack spacing={1.5} flex={1} minW={0}>
          {/* Logo */}
          <Box
            cursor="pointer"
            flexShrink={0}
            onClick={() => router.push('/')}
            borderRadius="4px"
            shadow="sm"
            w="32px"
            h="32px"
            px="3px"
            py="4px"
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            <GammaLogoIconOnly w="20px" colorMode="light" />
          </Box>

          <Box as={FiChevronRight} color="gray.400" flexShrink={0} />

          <EditableTitle docId={docId} title={title} />

          {/* Subtle save indicator */}
          {saveInfo.status !== 'saved' && (
            <Text fontSize="xs" color="gray.400" flexShrink={0}>
              {saveInfo.label}
            </Text>
          )}
        </HStack>

        <HStack spacing={2}>
          <Button variant="ghost" size="sm" fontWeight="500" fontSize="sm">
            Share
          </Button>
          <Button
            size="sm"
            colorScheme="deepocean"
            leftIcon={<FiPlay size={12} />}
            fontWeight="500"
            fontSize="sm"
          >
            Present
          </Button>
          <Menu placement="bottom-end">
            <MenuButton
              as={IconButton}
              aria-label="More options"
              icon={<FiMoreHorizontal />}
              variant="ghost"
              size="sm"
            />
            <MenuList minW="240px" py={0}>
              {/* Header with doc info */}
              <Box px={3} pt={3} pb={2} position="relative">
                <IconButton
                  aria-label="Close menu"
                  icon={<FiX />}
                  size="xs"
                  variant="ghost"
                  position="absolute"
                  top={2}
                  right={2}
                />
                <Text fontWeight="bold" fontSize="sm" pr={6} noOfLines={1}>
                  {doc?.title || title}
                </Text>
                {doc?.createdAt && (
                  <Text fontSize="xs" color="gray.500" mt={0.5}>
                    Created {formatDate(doc.createdAt)}
                  </Text>
                )}
                {doc?.createdBy?.name && (
                  <Text fontSize="xs" color="gray.500">
                    by {doc.createdBy.name}
                  </Text>
                )}
              </Box>
              <MenuDivider my={0} />

              <Box py={1}>
                <MenuItem fontSize="sm" icon={<FiSettings />}>
                  Settings...
                </MenuItem>
              </Box>
              <MenuDivider my={0} />

              <Box py={1}>
                <MenuItem fontSize="sm" icon={<FiClock />}>
                  Version history...
                </MenuItem>
              </Box>
              <MenuDivider my={0} />

              <Box py={1}>
                <MenuItem
                  fontSize="sm"
                  icon={<FiLayout />}
                  onClick={pageSetupModal.onOpen}
                >
                  Page setup...
                </MenuItem>
              </Box>
              <MenuDivider my={0} />

              <Box py={1}>
                <MenuItem fontSize="sm" icon={<FiTrash2 />} color="red.500">
                  Delete this gamma
                </MenuItem>
              </Box>
            </MenuList>
          </Menu>
          {currentUser && (
            <Avatar
              size="xs"
              name={currentUser.name}
              src={currentUser.avatarUrl || undefined}
              bg="deepocean.500"
              color="white"
              cursor="pointer"
              onClick={pickerModal.onOpen}
            />
          )}
        </HStack>
      </Flex>

      <UserPickerModal
        isOpen={pickerModal.isOpen}
        onClose={pickerModal.onClose}
        isDismissible
      />

      <PageSetupModal
        isOpen={pageSetupModal.isOpen}
        onClose={pageSetupModal.onClose}
        editor={editor}
      />
    </>
  )
}

export default TopBar
