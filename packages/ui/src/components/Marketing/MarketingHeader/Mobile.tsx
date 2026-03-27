import {
  Box,
  Button,
  chakra,
  Divider,
  Drawer,
  DrawerBody,
  DrawerContent,
  Flex,
  Heading,
  IconButton,
  IconButtonProps,
  Link,
  Spacer,
  Stack,
  useDisclosure,
} from '@chakra-ui/react'
import {
  faArrowLeft,
  faArrowRight,
  faChevronDown,
  faChevronLeft,
  faChevronRight,
} from '@fortawesome/pro-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useCallback, useState } from 'react'

import { GammaLogo } from '../../Logo/GammaLogo'
import { MarketingContainer } from '../MarketingContainer'
import { MARKETING_HEADER_HEIGHT } from './constants'
import { NavItemData, UserButtonData } from './types'

const Bar = chakra('span', {
  baseStyle: {
    display: 'block',
    pos: 'absolute',
    w: '1.25rem',
    h: '0.125rem',
    rounded: 'full',
    bg: 'currentcolor',
    mx: 'auto',
    insetStart: '0.125rem',
    transition: 'all 0.12s',
  },
})

const ToggleIcon = (props: { active: boolean }) => {
  const { active } = props
  return (
    <Box
      color="deepocean.950"
      className="group"
      data-active={active ? '' : undefined}
      as="span"
      display="block"
      w="1.5rem"
      h="1.5rem"
      pos="relative"
      aria-hidden
      pointerEvents="none"
    >
      <Bar
        top="0.4375rem"
        _groupActive={{ top: '0.6875rem', transform: 'rotate(45deg)' }}
      />
      <Bar
        bottom="0.4375rem"
        _groupActive={{ bottom: '0.6875rem', transform: 'rotate(-45deg)' }}
      />
    </Box>
  )
}
interface ToggleButtonProps extends IconButtonProps {
  isOpen: boolean
}
export const ToggleButton = (props: ToggleButtonProps) => {
  const { isOpen, ...iconButtonProps } = props
  return (
    <IconButton
      variant="unstyled"
      display="inline-flex"
      size="xs"
      icon={<ToggleIcon active={isOpen} />}
      {...iconButtonProps}
    />
  )
}

const SubNavItem = ({ item }: { item: NavItemData }) => {
  return (
    <Button
      w="100%"
      size="lg"
      fontSize="3xl"
      variant="ghost"
      as={Link}
      href={item.href}
      justifyContent="space-between"
      h="fit-content"
      {...(item?.id && {
        'data-id': `mobile-nav-item-${item.id}`,
      })}
    >
      <Heading as="h6" fontWeight="normal" color="deepocean.800">
        {item.label}
      </Heading>
    </Button>
  )
}

const NavItem = ({
  item,
  rtlEnabled,
}: {
  item: NavItemData
  rtlEnabled?: boolean
}) => {
  const [isOpen, setIsOpen] = useState(false)

  const onClick = useCallback(() => {
    if (!item.children) {
      return
    }
    setIsOpen(!isOpen)
  }, [isOpen, item.children])

  return (
    <Box>
      <Button
        variant="ghost"
        size="lg"
        w="100%"
        fontSize="3xl"
        fontWeight="bold"
        _hover={{ textDecoration: 'none' }}
        justifyContent="space-between"
        onClick={onClick}
        h="fit-content"
        {...(item?.id && {
          'data-id': `mobile-nav-item-${item.id}`,
        })}
        {...(item.children
          ? {
              href: '#',
              as: undefined,
              rightIcon: (
                <FontAwesomeIcon
                  icon={
                    isOpen
                      ? faChevronDown
                      : rtlEnabled
                      ? faChevronLeft
                      : faChevronRight
                  }
                  fixedWidth
                  size="xs"
                />
              ),
            }
          : {
              href: item.href,
              as: Link,
            })}
      >
        <Heading as="h6" fontWeight="semibold">
          {item.label}
        </Heading>
      </Button>
      {isOpen && (
        <Stack direction="column" spacing={3} w="100%" py={4} px={0}>
          {item.children?.map((child, index) => (
            <SubNavItem key={index} item={child} />
          ))}
        </Stack>
      )}
    </Box>
  )
}

const NavItems = ({
  items,
  rtlEnabled,
}: {
  items: NavItemData[]
  rtlEnabled?: boolean
}) => {
  return (
    <Stack
      direction="column"
      spacing={3}
      mt={6}
      w="100%"
      divider={<Divider borderColor="white" />}
    >
      {items.map((item, index) => (
        <NavItem key={index} item={item} rtlEnabled={rtlEnabled} />
      ))}
    </Stack>
  )
}
export const MarketingHeaderMobile = ({
  languageSwitcherComponent,
  isLoggedIn = false,
  rtlEnabled = false,
  navItems,
  homeUrl,
  userButtons,
}: {
  languageSwitcherComponent: React.ReactNode
  isLoggedIn?: boolean
  navItems: NavItemData[]
  rtlEnabled?: boolean
  homeUrl: string
  userButtons: UserButtonData
}) => {
  const {
    isOpen: isMenuOpen,
    onToggle: onMenuToggle,
    onClose: onMenuClose,
  } = useDisclosure()

  return (
    <Flex
      display={{ base: 'flex', lg: 'none' }}
      height={MARKETING_HEADER_HEIGHT}
      bg="whiteAlpha.800"
      backdropFilter="blur(10px)"
      py={0.5}
      alignItems="center"
      position="fixed"
      w="100%"
      top={'auto'}
      zIndex={isMenuOpen ? 'var(--chakra-zIndices-modalPopover)' : 'popover'}
      data-mobile-header
    >
      <MarketingContainer>
        <Flex
          width="100%"
          justifyContent="space-between"
          alignItems="center"
          gap={2}
        >
          <Link href={homeUrl} data-id="mobile-header-logo">
            <GammaLogo w="130px" />
          </Link>
          <Spacer />
          {/* Hide the marketing language switcher when the menu os open, because the modal doesn't scroll when the menu is open underneath it */}
          {!isMenuOpen && languageSwitcherComponent}
          <ToggleButton
            isOpen={isMenuOpen}
            aria-label="Toggle menu"
            onClick={onMenuToggle}
          />
          <Drawer
            placement="top"
            isOpen={isMenuOpen}
            onClose={onMenuClose}
            size="full"
            preserveScrollBarGap={true}
          >
            {/* We must override the default maxH to 100% to avoid having the buttons at the bottom
            be covered by mobile browser toolbars */}
            <DrawerContent
              bg="gradient.white-to-blue"
              backdropFilter="blur(10px)"
              maxH="100%"
            >
              <DrawerBody mt={MARKETING_HEADER_HEIGHT} p="4" overflowY="auto">
                <Stack
                  spacing={4}
                  minH="100%"
                  justifyContent="space-between"
                  w="100%"
                >
                  <NavItems items={navItems} rtlEnabled={rtlEnabled} />
                  <Spacer />

                  <Stack direction="column" spacing={2} w="100%">
                    {isLoggedIn ? (
                      <Button
                        w="100%"
                        size="lg"
                        rightIcon={
                          <FontAwesomeIcon
                            icon={rtlEnabled ? faArrowLeft : faArrowRight}
                            fixedWidth
                          />
                        }
                        as={Link}
                        href={userButtons.goToApp.href}
                        data-id={`mobile-nav-item-${userButtons.goToApp.id}`}
                      >
                        {userButtons.goToApp.label}
                      </Button>
                    ) : (
                      <>
                        <Button
                          size="lg"
                          variant="solid"
                          as={Link}
                          href={userButtons.signup.href}
                          data-id={`mobile-nav-item-${userButtons.signup.id}`}
                        >
                          {userButtons.signup.label}
                        </Button>
                        <Button
                          size="lg"
                          variant="plain"
                          as={Link}
                          href={userButtons.login.href}
                          data-id={`mobile-nav-item-${userButtons.login.id}`}
                        >
                          {userButtons.login.label}
                        </Button>
                      </>
                    )}
                  </Stack>
                </Stack>
              </DrawerBody>
            </DrawerContent>
          </Drawer>
        </Flex>
      </MarketingContainer>
    </Flex>
  )
}
