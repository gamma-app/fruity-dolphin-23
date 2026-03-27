import React from 'react'
import { HStack, IconButton } from '@chakra-ui/react'
import { FiGrid, FiList } from 'react-icons/fi'

export type ViewMode = 'grid' | 'list'

interface ViewToggleProps {
  view: ViewMode
  onChange: (view: ViewMode) => void
}

const ViewToggle: React.FC<ViewToggleProps> = ({ view, onChange }) => (
  <HStack spacing={1}>
    <IconButton
      aria-label="Grid view"
      icon={<FiGrid />}
      size="sm"
      variant={view === 'grid' ? 'solid' : 'ghost'}
      colorScheme={view === 'grid' ? 'brand' : 'gray'}
      onClick={() => onChange('grid')}
    />
    <IconButton
      aria-label="List view"
      icon={<FiList />}
      size="sm"
      variant={view === 'list' ? 'solid' : 'ghost'}
      colorScheme={view === 'list' ? 'brand' : 'gray'}
      onClick={() => onChange('list')}
    />
  </HStack>
)

export default ViewToggle
