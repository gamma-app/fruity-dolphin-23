import React from 'react'
import {
  VStack,
  Text,
  Avatar,
  Box,
  IconButton,
  useDisclosure,
} from '@chakra-ui/react'
import { useRouter } from 'next/router'
import {
  FiHome,
  FiUsers,
  FiMessageSquare,
} from 'react-icons/fi'
import { useUser } from '../../context/UserContext'
import UserPickerModal from '../UserPicker/UserPickerModal'
import { GammaLogoIconOnly } from '@interview/ui'

interface NavItemProps {
  icon: React.ElementType
  label: string
  href?: string
  active?: boolean
  onClick?: () => void
}

const NavItem: React.FC<NavItemProps> = ({
  icon: Icon,
  label,
  active,
  onClick,
}) => (
  <VStack
    spacing={0.5}
    w="48px"
    py={2}
    borderRadius="md"
    cursor={onClick ? 'pointer' : 'default'}
    bg={active ? 'deepocean.50' : 'transparent'}
    color={active ? 'deepocean.700' : 'gray.600'}
    _hover={{ bg: active ? 'deepocean.50' : 'gray.100' }}
    onClick={onClick}
    transition="all 0.15s"
    align="center"
  >
    <Box as={Icon} boxSize="20px" />
    <Text fontSize="10px" lineHeight="1.2" fontWeight={active ? '600' : '400'}>
      {label}
    </Text>
  </VStack>
)

const navItems: Array<{
  label: string
  icon: React.ElementType
  href: string | null
}> = [
  { label: 'Home', icon: FiHome, href: '/' },
  { label: 'Members', icon: FiUsers, href: '/members' },
]

const SidebarNav: React.FC = () => {
  const router = useRouter()
  const { currentUser } = useUser()
  const { isOpen, onOpen, onClose } = useDisclosure()

  return (
    <>
      <Box
        as="nav"
        w="76px"
        minH="100vh"
        bg="white"
        borderRight="1px solid"
        borderColor="gray.100"
        display="flex"
        flexDirection="column"
        py={3}
        alignItems="center"
        justifyContent="space-between"
      >
        {/* Top: logo + nav items */}
        <VStack spacing={1}>
          <Box mb={4} cursor="pointer" onClick={() => router.push('/')}>
            <GammaLogoIconOnly w="28px" />
          </Box>

          {navItems.map(({ label, icon, href }) => {
            const isActive = href
              ? router.pathname === href
              : false
            return (
              <NavItem
                key={label}
                icon={icon}
                label={label}
                active={isActive}
                onClick={href ? () => router.push(href) : undefined}
              />
            )
          })}
        </VStack>

        {/* Bottom: actions + avatar */}
        <VStack spacing={2}>
          <IconButton
            aria-label="Feedback"
            icon={<FiMessageSquare />}
            variant="ghost"
            size="sm"
            color="gray.500"
            _hover={{ bg: 'gray.100' }}
          />
          {currentUser && (
            <Avatar
              size="sm"
              name={currentUser.name}
              src={currentUser.avatarUrl || undefined}
              bg="deepocean.600"
              color="white"
              cursor="pointer"
              onClick={onOpen}
              ring="2px"
              ringColor="deepocean.400"
            />
          )}
        </VStack>
      </Box>

      <UserPickerModal isOpen={isOpen} onClose={onClose} isDismissible />
    </>
  )
}

export default SidebarNav
