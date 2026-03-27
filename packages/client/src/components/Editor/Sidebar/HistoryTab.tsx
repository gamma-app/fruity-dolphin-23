import React from 'react'
import { Center, Text, VStack } from '@chakra-ui/react'
import { FiClock } from 'react-icons/fi'

const HistoryTab: React.FC = () => (
  <Center h="200px">
    <VStack spacing={2} color="gray.400">
      <FiClock size={24} />
      <Text fontSize="sm">No version history</Text>
    </VStack>
  </Center>
)

export default HistoryTab
