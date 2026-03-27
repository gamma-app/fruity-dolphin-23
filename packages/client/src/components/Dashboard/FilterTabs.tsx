import React from 'react'
import { HStack, Button } from '@chakra-ui/react'

export type FilterType = 'all' | 'recent' | 'created'

interface FilterTabsProps {
  active: FilterType
  onChange: (filter: FilterType) => void
}

const filters: { key: FilterType; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'recent', label: 'Recent' },
  { key: 'created', label: 'Created by you' },
]

const FilterTabs: React.FC<FilterTabsProps> = ({ active, onChange }) => (
  <HStack spacing={1}>
    {filters.map(({ key, label }) => (
      <Button
        key={key}
        size="sm"
        variant={active === key ? 'solid' : 'ghost'}
        colorScheme={active === key ? 'brand' : 'gray'}
        onClick={() => onChange(key)}
        fontWeight={active === key ? '600' : '400'}
      >
        {label}
      </Button>
    ))}
  </HStack>
)

export default FilterTabs
