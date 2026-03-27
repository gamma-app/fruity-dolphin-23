import React from 'react'
import { Button } from '@chakra-ui/react'
import { FiPlus } from 'react-icons/fi'
import { useMutation } from '@apollo/client'
import { useRouter } from 'next/router'
import { CREATE_DOC, GET_DOCS } from '../../graphql/docs'
import { useUser } from '../../context/UserContext'

const NewDocButton: React.FC = () => {
  const router = useRouter()
  const { currentUser } = useUser()
  const [createDoc, { loading }] = useMutation(CREATE_DOC, {
    refetchQueries: [{ query: GET_DOCS }],
  })

  const handleCreate = async () => {
    if (!currentUser) return
    try {
      const { data } = await createDoc({
        variables: { input: { createdById: currentUser.id } },
      })
      if (data?.createDoc?.id) {
        router.push(`/doc/${data.createDoc.id}`)
      }
    } catch (err) {
      console.error('Failed to create doc:', err)
    }
  }

  return (
    <Button
      leftIcon={<FiPlus />}
      colorScheme="deepocean"
      variant="solid"
      onClick={handleCreate}
      isLoading={loading}
      size="md"
    >
      Create
    </Button>
  )
}

export default NewDocButton
