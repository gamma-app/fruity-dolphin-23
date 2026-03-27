import React, { useRef } from 'react'
import {
  AlertDialog,
  AlertDialogOverlay,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogBody,
  AlertDialogFooter,
  Button,
  useToast,
} from '@chakra-ui/react'
import { useMutation } from '@apollo/client'
import { DELETE_DOC } from '../../graphql/docs'

interface DeleteDocModalProps {
  isOpen: boolean
  onClose: () => void
  docId: string
  docTitle: string
}

const DeleteDocModal: React.FC<DeleteDocModalProps> = ({
  isOpen,
  onClose,
  docId,
  docTitle,
}) => {
  const cancelRef = useRef<HTMLButtonElement>(null)
  const toast = useToast()
  const [deleteDoc, { loading }] = useMutation(DELETE_DOC, {
    update(cache, { data }) {
      if (data?.deleteDoc) {
        cache.evict({ id: cache.identify(data.deleteDoc) })
      }
    },
  })

  const handleDelete = async () => {
    try {
      await deleteDoc({ variables: { id: docId } })
      toast({ title: 'Document deleted', status: 'success', duration: 2000 })
      onClose()
    } catch (err) {
      console.error('Failed to delete doc:', err)
      toast({ title: 'Failed to delete', status: 'error', duration: 3000 })
    }
  }

  return (
    <AlertDialog
      isOpen={isOpen}
      leastDestructiveRef={cancelRef as React.RefObject<HTMLButtonElement>}
      onClose={onClose}
      isCentered
    >
      <AlertDialogOverlay />
      <AlertDialogContent>
        <AlertDialogHeader>Delete "{docTitle || 'Untitled'}"?</AlertDialogHeader>
        <AlertDialogBody>
          This action cannot be undone.
        </AlertDialogBody>
        <AlertDialogFooter>
          <Button ref={cancelRef} onClick={onClose}>
            Cancel
          </Button>
          <Button
            colorScheme="red"
            onClick={handleDelete}
            isLoading={loading}
            ml={3}
          >
            Delete
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export default DeleteDocModal
