import React from 'react'
import { Center, Text, VStack } from '@chakra-ui/react'
import { FiMessageSquare } from 'react-icons/fi'

const CommentsTab: React.FC = () => (
  <Center h="200px">
    <VStack spacing={2} color="gray.400">
      <FiMessageSquare size={24} />
      <Text fontSize="sm">No comments yet</Text>
    </VStack>
  </Center>
)

export default CommentsTab
