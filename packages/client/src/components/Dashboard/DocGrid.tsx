import React from 'react'
import { SimpleGrid } from '@chakra-ui/react'
import DocCard from './DocCard'

interface Doc {
  id: string
  title: string
  updatedAt: string
  updatedBy: { id: string; name: string; avatarUrl: string | null }
}

interface DocGridProps {
  docs: Doc[]
}

const DocGrid: React.FC<DocGridProps> = ({ docs }) => (
  <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4, xl: 5 }} spacing={4}>
    {docs.map((doc, index) => (
      <DocCard key={doc.id} doc={doc} index={index} />
    ))}
  </SimpleGrid>
)

export default DocGrid
