import React from 'react'
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  VStack,
  HStack,
  Avatar,
  Text,
  Box,
  Spinner,
  Center,
} from '@chakra-ui/react'
import { useQuery } from '@apollo/client'
import { GET_USERS } from '../../graphql/users'
import { useUser, User } from '../../context/UserContext'

interface UserPickerModalProps {
  isOpen: boolean
  onClose: () => void
  isDismissible?: boolean
}

const UserPickerModal: React.FC<UserPickerModalProps> = ({
  isOpen,
  onClose,
  isDismissible = false,
}) => {
  const { setCurrentUser, currentUser } = useUser()
  const { data, loading } = useQuery(GET_USERS)

  const handleSelect = (user: User) => {
    setCurrentUser(user)
    onClose()
  }

  const getInitials = (name: string) =>
    name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      closeOnOverlayClick={isDismissible}
      closeOnEsc={isDismissible}
      isCentered
      size="md"
    >
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Who are you?</ModalHeader>
        <ModalBody pb={6}>
          {loading ? (
            <Center py={8}>
              <Spinner />
            </Center>
          ) : (
            <VStack spacing={2} align="stretch">
              {data?.users?.map((user: User) => (
                <HStack
                  key={user.id}
                  p={3}
                  borderRadius="md"
                  cursor="pointer"
                  bg={currentUser?.id === user.id ? 'brand.50' : 'transparent'}
                  _hover={{ bg: 'gray.50' }}
                  onClick={() => handleSelect(user)}
                  transition="background 0.15s"
                >
                  <Avatar
                    size="sm"
                    name={user.name}
                    src={user.avatarUrl || undefined}
                    bg="deepocean.600"
                    color="white"
                  />
                  <Text fontWeight="medium" fontSize="sm">
                    {user.name}
                  </Text>
                </HStack>
              ))}
            </VStack>
          )}
        </ModalBody>
      </ModalContent>
    </Modal>
  )
}

export default UserPickerModal
