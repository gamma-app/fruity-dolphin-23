import {
  Alert,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  Flex,
  Text,
  Button,
  Input,
} from '@chakra-ui/react'
import { useClipboard } from '@chakra-ui/react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

export const InviteToOrganizationModal = ({ isOpen, onClose }) => {
  const { hasCopied, onCopy } = useClipboard('Secret URL')
  return (
    <Modal closeOnOverlayClick={true} isOpen={isOpen} onClose={onClose}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Invite people to Acme Co.</ModalHeader>
        <ModalCloseButton />
        <ModalBody pb={6}>
          Share this link with people in your organization to give them access
          to Gamma.
          <Flex my={4}>
            <Input
              variant="filled"
              value={'https://gamma.app/acme-co/join/0IvgSPgqcSZb2NQsGc2QlnG7'}
              isReadOnly
              placeholder="Welcome"
            />
            <Button onClick={onCopy} ml={2}>
              {hasCopied ? 'Copied' : 'Copy'}
            </Button>
          </Flex>
          <Alert
            mt={2}
            bg="orange.100"
            fontSize="sm"
            borderRadius={4}
            d="block"
          >
            <Text fontWeight="bold" d="block">
              Heads up: this is a special link
            </Text>
            Anyone with this link can join your organization and will be able to
            view and edit docs that are not private.
          </Alert>
        </ModalBody>
      </ModalContent>
    </Modal>
  )
}
