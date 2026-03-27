import React, { useState, useEffect } from 'react'
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Input,
  useToast,
} from '@chakra-ui/react'
import { useMutation } from '@apollo/client'
import { UPDATE_DOC } from '../../graphql/docs'

interface RenameDocModalProps {
  isOpen: boolean
  onClose: () => void
  docId: string
  currentTitle: string
}

const RenameDocModal: React.FC<RenameDocModalProps> = ({
  isOpen,
  onClose,
  docId,
  currentTitle,
}) => {
  const [title, setTitle] = useState(currentTitle)
  const toast = useToast()
  const [updateDoc, { loading }] = useMutation(UPDATE_DOC)

  useEffect(() => {
    setTitle(currentTitle)
  }, [currentTitle, isOpen])

  const handleSave = async () => {
    try {
      await updateDoc({
        variables: { id: docId, input: { title } },
      })
      toast({ title: 'Document renamed', status: 'success', duration: 2000 })
      onClose()
    } catch (err) {
      console.error('Failed to rename doc:', err)
      toast({ title: 'Failed to rename', status: 'error', duration: 3000 })
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered size="sm">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Rename Document</ModalHeader>
        <ModalBody>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Document title"
            autoFocus
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSave()
            }}
          />
        </ModalBody>
        <ModalFooter>
          <Button variant="ghost" mr={2} onClick={onClose}>
            Cancel
          </Button>
          <Button
            colorScheme="brand"
            onClick={handleSave}
            isLoading={loading}
          >
            Save
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}

export default RenameDocModal
