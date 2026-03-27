import {
  Alert,
  AlertIcon,
  Box,
  Collapse,
  Flex,
  Button,
  Input,
  Text,
  Circle,
  Avatar,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuItemOption,
  MenuGroup,
  MenuOptionGroup,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Stack,
  Table,
  Thead,
  Tbody,
  Tfoot,
  Tr,
  Th,
  Td,
  TableCaption,
} from '@chakra-ui/react'
import { useRef, useState } from 'react'

export const NameDocumentModal = ({ isOpen, onClose }) => {
  const [value, setValue] = useState()
  const initialRef = useRef(undefined)

  return (
    <Modal
      closeOnOverlayClick={true}
      isOpen={isOpen}
      initialFocusRef={initialRef}
    >
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Name your doc before sharing</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <Input required ref={initialRef} placeholder="Untitled doc" />
        </ModalBody>
        <ModalFooter>
          <Stack spacing={2} direction="row" align="center">
            <Button>Add Name</Button>
          </Stack>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}
