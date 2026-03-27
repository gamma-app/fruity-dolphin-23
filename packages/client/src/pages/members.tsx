import React from 'react'
import { Box, Heading, SimpleGrid, Spinner, Center } from '@chakra-ui/react'
import { useQuery } from '@apollo/client'
import { GET_USERS } from '../graphql/users'
import MemberCard from '../components/Members/MemberCard'
import { User } from '../context/UserContext'

const MembersPage: React.FC = () => {
  const { data, loading } = useQuery(GET_USERS)

  return (
    <Box p={6} maxW="800px" mx="auto">
      <Heading size="lg" mb={6}>Team Members</Heading>

      {loading ? (
        <Center py={8}>
          <Spinner size="lg" color="brand.500" />
        </Center>
      ) : (
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={3}>
          {data?.users?.map((user: User) => (
            <MemberCard key={user.id} user={user} />
          ))}
        </SimpleGrid>
      )}
    </Box>
  )
}

export default MembersPage
