import React, { ReactNode } from 'react'
import { Flex, Box, useDisclosure } from '@chakra-ui/react'
import { useRouter } from 'next/router'
import SidebarNav from './SidebarNav'
import UserPickerModal from '../UserPicker/UserPickerModal'
import { useUser } from '../../context/UserContext'

interface AppShellProps {
  children: ReactNode
}

const AppShell: React.FC<AppShellProps> = ({ children }) => {
  const { currentUser, loading } = useUser()
  const router = useRouter()
  const {
    isOpen: isPickerOpen,
    onClose: onPickerClose,
  } = useDisclosure({ defaultIsOpen: !loading && !currentUser })

  const showPicker = !loading && !currentUser
  const isEditorPage = router.pathname.startsWith('/doc/')

  // Editor page takes full viewport — no sidebar nav
  if (isEditorPage) {
    return (
      <>
        {children}
        <UserPickerModal
          isOpen={showPicker || isPickerOpen}
          onClose={onPickerClose}
          isDismissible={!showPicker}
        />
      </>
    )
  }

  return (
    <>
      <Flex minH="100vh">
        <SidebarNav />
        <Box flex={1} bg="white" overflow="auto">
          {children}
        </Box>
      </Flex>

      <UserPickerModal
        isOpen={showPicker || isPickerOpen}
        onClose={onPickerClose}
        isDismissible={!showPicker}
      />
    </>
  )
}

export default AppShell
