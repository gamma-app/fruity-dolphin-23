import React from 'react'
import { HStack, Avatar, Box, Text, Badge } from '@chakra-ui/react'
import { User, useUser } from '../../context/UserContext'

interface MemberCardProps {
  user: User
}

const roleColorScheme: Record<string, string> = {
  engineer: 'blue',
  designer: 'purple',
  pm: 'green',
}

const MemberCard: React.FC<MemberCardProps> = ({ user }) => {
  const { currentUser } = useUser()
  const isCurrentUser = currentUser?.id === user.id

  return (
    <HStack
      p={4}
      bg="white"
      borderRadius="lg"
      border="1px solid"
      borderColor="gray.200"
      spacing={3}
    >
      <Avatar
        size="md"
        name={user.name}
        src={user.avatarUrl || undefined}
        bg="brand.500"
        color="white"
      />
      <Box flex={1}>
        <HStack spacing={2}>
          <Text fontWeight="600" fontSize="sm">
            {user.name}
          </Text>
          {isCurrentUser && (
            <Badge colorScheme="brand" fontSize="xs">
              You
            </Badge>
          )}
        </HStack>
        <Badge
          colorScheme={roleColorScheme[user.role] || 'gray'}
          fontSize="xs"
          mt={1}
        >
          {user.role}
        </Badge>
      </Box>
    </HStack>
  )
}

export default MemberCard
