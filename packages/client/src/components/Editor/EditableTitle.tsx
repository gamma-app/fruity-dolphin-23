import React from 'react'
import {
  Editable,
  EditableInput,
  EditablePreview,
  useToast,
} from '@chakra-ui/react'
import { useMutation } from '@apollo/client'
import { UPDATE_DOC } from '../../graphql/docs'
import { useUser } from '../../context/UserContext'

interface EditableTitleProps {
  docId: string
  title: string
}

const EditableTitle: React.FC<EditableTitleProps> = ({ docId, title }) => {
  const toast = useToast()
  const { currentUser } = useUser()
  const [updateDoc] = useMutation(UPDATE_DOC)

  const handleSubmit = async (nextTitle: string) => {
    if (nextTitle === title) return
    try {
      await updateDoc({
        variables: {
          id: docId,
          input: { title: nextTitle, updatedById: currentUser?.id },
        },
      })
    } catch (err) {
      console.error('Failed to update title:', err)
      toast({ title: 'Failed to save title', status: 'error', duration: 2000 })
    }
  }

  return (
    <Editable
      defaultValue={title || 'Untitled'}
      placeholder="Untitled"
      fontSize="sm"
      fontWeight="600"
      maxW="400px"
      onSubmit={handleSubmit}
    >
      <EditablePreview
        noOfLines={1}
        cursor="pointer"
        px={1}
        _hover={{ bg: 'gray.100' }}
        borderRadius="sm"
      />
      <EditableInput px={1} />
    </Editable>
  )
}

export default EditableTitle
