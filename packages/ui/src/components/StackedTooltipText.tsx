import { Stack, Text } from '@chakra-ui/react'
import React from 'react'

export const StackedTooltipText = ({
  label,
  description,
}: {
  label: string
  description: string
}) => {
  return (
    <Stack spacing="0">
      <Text>{label}</Text>
      <Text fontSize="xs" color="gray.400">
        {description}
      </Text>
    </Stack>
  )
}
