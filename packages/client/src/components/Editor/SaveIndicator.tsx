import React from 'react'
import { HStack, Box, Text } from '@chakra-ui/react'
import { SaveStatus } from '../../hooks/useSaveStatus'

interface SaveIndicatorProps {
  status: SaveStatus
  label: string
  color: string
}

const SaveIndicator: React.FC<SaveIndicatorProps> = ({ status, label, color }) => (
  <HStack spacing={1.5}>
    <Box w="8px" h="8px" borderRadius="full" bg={color} />
    <Text fontSize="xs" color="gray.500">
      {label}
    </Text>
  </HStack>
)

export default SaveIndicator
