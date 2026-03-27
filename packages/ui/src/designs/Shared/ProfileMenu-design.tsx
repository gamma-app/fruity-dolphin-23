import {
  Tooltip,
  Avatar,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuGroup,
  MenuDivider,
} from '@chakra-ui/react'
import { useDisclosure } from '@chakra-ui/react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { InviteToOrganizationModal } from './InviteToOrganizationModal-design'

export const ProfileMenu = (props) => {
  const { isOpen, onOpen, onClose } = useDisclosure()
  return (
    <>
      <Menu>
        <Tooltip label="Profile">
          <MenuButton
            as={Avatar}
            ml={4}
            name="Leo Gill"
            src="https://images.unsplash.com/photo-1502378735452-bc7d86632805?ixlib=rb-0.3.5&q=80&fm=jpg&crop=faces&fit=crop&h=200&w=200&s=aa3a807e1bbdfd4364d1f449eaa96d82"
            size="xs"
            cursor="pointer"
            transition="box-shadow 150ms ease-out"
            _hover={{
              shadow: '0 0 0 3px #CBD5E0',
            }}
          ></MenuButton>
        </Tooltip>
        <MenuList>
          <MenuGroup title="Profile">
            <MenuItem icon={<FontAwesomeIcon icon={faSignOutAlt} />}>
              Sign out
            </MenuItem>
          </MenuGroup>
          <MenuDivider />
          <MenuGroup title="Organization">
            <MenuItem
              onClick={onOpen}
              icon={<FontAwesomeIcon icon={faUserPlus} />}
            >
              Invite people to Acme Co...
            </MenuItem>
          </MenuGroup>
        </MenuList>
      </Menu>
      <InviteToOrganizationModal isOpen={isOpen} onClose={onClose} />
    </>
  )
}
