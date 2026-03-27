import {
  Button,
  Flex,
  Link,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Spacer,
  Stack,
} from '@chakra-ui/react'
import { faArrowLeft, faArrowRight } from '@fortawesome/pro-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

import { GammaLogo } from '../../Logo/GammaLogo'
import { MarketingContainer } from '../MarketingContainer'
import { MARKETING_HEADER_HEIGHT } from './constants'
import type { NavItemData, UserButtonData } from './types'

type NavItemProps = {
  item: NavItemData
  rtlEnabled: boolean
}

const NavItem = ({ item, rtlEnabled }: NavItemProps) => {
  if (item.children) {
    return (
      <Stack direction="column">
        <Popover
          trigger="hover"
          placement={rtlEnabled ? 'bottom-end' : 'bottom-start'}
          direction={rtlEnabled ? 'rtl' : 'ltr'}
          gutter={0}
        >
          {({ isOpen }) => (
            <>
              <PopoverTrigger>
                <Button
                  size="md"
                  onClick={(e) => e.preventDefault()}
                  fontSize="md"
                  cursor="pointer"
                  variant="ghost"
                  bg={isOpen ? 'deepocean.50' : undefined}
                >
                  {item.label}
                </Button>
              </PopoverTrigger>
              <PopoverContent
                bg="transparent"
                border="none"
                outline="none"
                boxShadow="none"
              >
                <Stack
                  direction="column"
                  p={6}
                  spacing={4}
                  bg="white"
                  borderRadius="xl"
                  border="1px solid"
                  borderColor="whiteAlpha.600"
                  boxShadow="blue-shadow"
                >
                  {item.children?.map((child, ind) => (
                    <Button
                      key={ind}
                      as={Link}
                      variant="link"
                      href={child.href}
                      fontSize="md"
                      justifyContent="flex-start"
                      {...(child?.id && {
                        'data-id': `desktop-nav-item-${child.id}`,
                      })}
                    >
                      {child.label}
                    </Button>
                  ))}
                </Stack>
              </PopoverContent>
            </>
          )}
        </Popover>
      </Stack>
    )
  }
  return (
    <Button
      as={Link}
      variant="ghost"
      href={item.href}
      fontSize="md"
      size="md"
      {...(item?.id && {
        'data-id': `desktop-nav-item-${item.id}`,
      })}
    >
      {item.label}
    </Button>
  )
}

const NavItems = ({
  items,
  rtlEnabled,
}: {
  items: NavItemData[]
  rtlEnabled: boolean
}) => {
  return (
    <Stack direction="row" spacing="2">
      {items.map((item, index) => (
        <NavItem key={index} item={item} rtlEnabled={rtlEnabled} />
      ))}
    </Stack>
  )
}

export const MarketingHeaderDesktop = ({
  languageSwitcherComponent,
  isLoggedIn = false,
  navItems,
  rtlEnabled = false,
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
  return (
    <Flex
      display={{ base: 'none', lg: 'flex' }}
      height={MARKETING_HEADER_HEIGHT}
      bg="whiteAlpha.800"
      backdropFilter="blur(10px)"
      py={0.5}
      alignItems="center"
      position="fixed"
      w="100%"
      top={0}
      zIndex="sticky"
      sx={{
        'button, a': {
          fontWeight: 'medium',
        },
        'a:hover': {
          textDecoration: 'none',
        },
      }}
      data-desktop-header
    >
      <MarketingContainer>
        <Flex justifyContent="space-between" alignItems="center" gap={8}>
          <Link href={homeUrl} p={2} me={-3} data-id="desktop-header-logo">
            <GammaLogo w="100px" />
          </Link>
          <NavItems items={navItems} rtlEnabled={rtlEnabled} />
          <Spacer />
          <Stack direction="row" spacing="2" justifyContent="flex-end">
            {languageSwitcherComponent}
            {isLoggedIn ? (
              <Button
                ms={3} // Cheat a little and give more spacing because the text link
                size="md"
                fontSize="md"
                as={Link}
                href={userButtons.goToApp.href}
                data-id={`desktop-nav-item-${userButtons.goToApp.id}`}
                rightIcon={
                  <FontAwesomeIcon
                    icon={rtlEnabled ? faArrowLeft : faArrowRight}
                    fixedWidth
                  />
                }
              >
                {userButtons.goToApp.label}
              </Button>
            ) : (
              <>
                <Button
                  size="md"
                  fontSize="md"
                  variant="ghost"
                  as={Link}
                  href={userButtons.login.href}
                  data-id={`desktop-nav-item-${userButtons.login.id}`}
                >
                  {userButtons.login.label}
                </Button>
                <Button
                  ms={3} // Cheat a little and give more spacing because the text link
                  // gives the illusion of wider spacing
                  size="md"
                  fontSize="md"
                  px={8}
                  variant="solid"
                  as={Link}
                  href={userButtons.signup.href}
                  data-id={`desktop-nav-item-${userButtons.signup.id}`}
                >
                  {userButtons.signup.label}
                </Button>
              </>
            )}
          </Stack>
        </Flex>
      </MarketingContainer>
    </Flex>
  )
}
