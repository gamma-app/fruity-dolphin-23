import React, { useState, useEffect, useMemo } from 'react'
import {
  Box,
  Flex,
  Heading,
  Center,
  Text,
  Skeleton,
  SimpleGrid,
  Icon,
} from '@chakra-ui/react'
import { FiBriefcase } from 'react-icons/fi'
import { useQuery } from '@apollo/client'
import { GET_DOCS } from '../graphql/docs'
import { useUser } from '../context/UserContext'
import DocGrid from '../components/Dashboard/DocGrid'
import DocList from '../components/Dashboard/DocList'
import FilterTabs, { FilterType } from '../components/Dashboard/FilterTabs'
import ViewToggle, { ViewMode } from '../components/Dashboard/ViewToggle'
import NewDocButton from '../components/Dashboard/NewDocButton'

const Dashboard: React.FC = () => {
  const { data, loading, error } = useQuery(GET_DOCS)
  const { currentUser } = useUser()

  const [view, setView] = useState<ViewMode>('grid')
  const [filter, setFilter] = useState<FilterType>('all')

  // Persist view mode
  useEffect(() => {
    if (typeof window === 'undefined') return
    const saved = localStorage.getItem('dashboard-view')
    if (saved === 'grid' || saved === 'list') setView(saved)
  }, [])

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('dashboard-view', view)
    }
  }, [view])

  const docs = useMemo(() => {
    const all = data?.docs ? [...data.docs] : []

    // Sort by most recent
    all.sort((a: any, b: any) =>
      new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    )

    if (filter === 'created' && currentUser) {
      return all.filter((d: any) => d.createdBy?.id === currentUser.id)
    }

    // 'all' and 'recent' show same sorted list
    return all
  }, [data, filter, currentUser])

  return (
    <Box bg="white" minH="100%" px={{ base: 4, md: 6, lg: 8 }} py={6}>
      {/* Top bar */}
      <Flex
        justify="space-between"
        align="center"
        pb={4}
        mb={4}
        borderBottom="1px solid"
        borderColor="gray.200"
      >
        <Flex align="center" gap={2}>
          <Icon as={FiBriefcase} boxSize={5} color="gray.700" />
          <Heading size="md" fontWeight="700">Gammas</Heading>
        </Flex>
        <NewDocButton />
      </Flex>

      {/* Filter tabs + view toggle */}
      <Flex justify="space-between" align="center" mb={5} wrap="wrap" gap={2}>
        <FilterTabs active={filter} onChange={setFilter} />
        <ViewToggle view={view} onChange={setView} />
      </Flex>

      {loading && (
        <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4, xl: 5 }} spacing={4}>
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} h="180px" borderRadius="lg" />
          ))}
        </SimpleGrid>
      )}

      {!loading && docs.length === 0 && (
        <Center py={16}>
          <Box textAlign="center">
            <Text color="gray.500" mb={4}>No documents yet</Text>
            <NewDocButton />
          </Box>
        </Center>
      )}

      {!loading && docs.length > 0 && (
        view === 'grid'
          ? <DocGrid docs={docs} />
          : <DocList docs={docs} />
      )}
    </Box>
  )
}

export default Dashboard
