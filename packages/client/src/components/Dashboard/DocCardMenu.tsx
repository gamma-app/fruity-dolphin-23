import React from 'react'
import {
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  IconButton,
} from '@chakra-ui/react'
import { FiMoreHorizontal, FiEdit2, FiTrash2 } from 'react-icons/fi'

interface DocCardMenuProps {
  onRename: () => void
  onDelete: () => void
}

const DocCardMenu: React.FC<DocCardMenuProps> = ({ onRename, onDelete }) => (
  <Menu>
    <MenuButton
      as={IconButton}
      icon={<FiMoreHorizontal />}
      variant="ghost"
      size="xs"
      aria-label="Document options"
      onClick={(e) => e.stopPropagation()}
    />
    <MenuList onClick={(e) => e.stopPropagation()}>
      <MenuItem icon={<FiEdit2 />} onClick={onRename}>
        Rename
      </MenuItem>
      <MenuItem icon={<FiTrash2 />} color="red.500" onClick={onDelete}>
        Delete
      </MenuItem>
    </MenuList>
  </Menu>
)

export default DocCardMenu
