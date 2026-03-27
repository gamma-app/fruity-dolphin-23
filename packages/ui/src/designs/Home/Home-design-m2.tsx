import React, { useRef, useEffect, useState, useCallback } from 'react'
import {
  Box,
  Divider,
  IconButton,
  Link,
  Wrap,
  WrapItem,
  LinkBox,
  LinkOverlay,
  Center,
  Grid,
  GridItem,
  Kbd,
  Alert,
  Input,
  InputGroup,
  InputLeftElement,
  InputRightElement,
  HStack,
  VStack,
  StackDivider,
  Flex,
  Image,
  Text,
  Heading,
  Button,
  ButtonGroup,
  Tooltip,
  Container,
  Avatar,
  AvatarBadge,
  AvatarGroup,
  Spacer,
  Collapse,
  Textarea,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  Stack,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuItemOption,
  MenuGroup,
  MenuOptionGroup,
  MenuIcon,
  MenuCommand,
  MenuDivider,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Table,
  Thead,
  Tbody,
  Tfoot,
  Tr,
  Th,
  Td,
  TableCaption,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
} from '@chakra-ui/react'

const Brightness = function (color) {
  const rgb = color
    .substring(4, color.length - 1)
    .replace(/ /g, '')
    .split(',')

  var R = parseInt(rgb[0])
  var G = parseInt(rgb[1])
  var B = parseInt(rgb[2])
  return Math.sqrt(R * R * 0.241 + G * G * 0.691 + B * B * 0.068)
}

import { useDisclosure } from '@chakra-ui/react'
import { useClipboard } from '@chakra-ui/react'
import moment from 'moment'
const momentRandom = require('moment-random')

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import * as iconsExports from '@fortawesome/pro-solid-svg-icons'
import { render } from 'react-dom'
Object.entries(iconsExports).forEach(
  ([name, exported]) => (window[name] = exported)
)

import { Logo } from '../Shared/Logo'
import { ProfileMenu } from '../Shared/ProfileMenu-design'

var randomWords = require('random-words')
var chance = require('chance').Chance()

const TooltipAvatar: typeof Avatar = (props: any) => (
  <Tooltip label={props.name}>
    <Avatar {...props} borderColor="none" />
  </Tooltip>
)

const DocGridItem = (props) => {
  const dateCreated = momentRandom(new Date(), moment('Apr 15, 2021'))
  const dateModified = moment(momentRandom(new Date(), dateCreated)).fromNow()

  const hasComments = chance.bool({ likelihood: 30 })
  const isFancy = chance.bool({ likelihood: 30 })
  const hasBgColor = chance.bool({ likelihood: 50 })
  const bgColor = chance.color({ format: 'rgb' })
  const brightness = Brightness(bgColor)
  const bgIsDark = brightness < 150
  const imageSrc = `https://picsum.photos/300/500?random=${
    Math.floor(Math.random() * 100) + 1
  }`

  const title = randomWords({
    min: 1,
    max: 8,
    join: ' ',
    formatter: (word, index) => {
      return index === 0
        ? word.slice(0, 1).toUpperCase().concat(word.slice(1))
        : word
    },
  })

  const contents = (
    <Box>
      <Text
        fontSize="11px"
        fontWeight="600"
        mb={2}
        noOfLines={1}
        noOfLines="2"
        whiteSpace=""
      >
        {randomWords({
          min: 1,
          max: 8,
          join: ' ',
          formatter: (word, index) => {
            return index === 0
              ? word.slice(0, 1).toUpperCase().concat(word.slice(1))
              : word
          },
        })}
      </Text>
      <Text fontSize="9px" noOfLines={1} noOfLines="4" whiteSpace="">
        {randomWords({ min: 3, max: 100, join: ' ' })}
      </Text>
    </Box>
  )

  return (
    <GridItem
      bg="linen.50"
      borderRadius="5px"
      shadow="md"
      as={LinkBox}
      _focusWithin={{ shadow: 'outline' }}
      _hover={{ shadow: 'lg' }}
      transition="box-shadow .2s ease "
    >
      <Flex direction="column">
        {isFancy ? (
          <Flex
            overflow="hidden"
            borderTopRadius="5px"
            borderBottom="1px solid black"
            borderColor="gray.200"
            bg={`url(${imageSrc})`}
            bgSize="cover"
            p={3}
            color="white"
            height={36}
            align="center"
          >
            <Box
              p={3}
              borderRadius={5}
              shadow="dark-lg"
              bg="rgba(0,0,0,.3)"
              style={{ backdropFilter: 'blur(100px)' }}
            >
              {contents}
            </Box>
          </Flex>
        ) : (
          <Flex
            overflow="hidden"
            borderTopRadius="5px"
            borderBottom="1px solid black"
            borderColor="gray.200"
            bg={hasBgColor ? bgColor : 'white'}
            p={3}
            color={bgIsDark && hasBgColor ? 'white' : 'gray.700'}
            height={36}
            align="center"
          >
            <Box p={3}>{contents}</Box>
          </Flex>

          // <Flex
          //   direction="column"
          //   borderTopRadius="5px"
          //   height={36}
          //   borderBottom="1px solid black"
          //   borderColor="gray.200"
          //   bg={hasBgColor ? bgColor : "white"}
          //   p={6}
          //   color={bgIsDark && hasBgColor ? "white" : "gray.700"}
          // >
          //   {contents}
          // </Flex>
        )}
        <Box p={3}>
          <LinkOverlay outline="none" href="#">
            <Text noOfLines={2} h={12}>
              {title}
            </Text>
          </LinkOverlay>
          <Flex mt={2} align="center">
            <TooltipAvatar
              name={`Created by ${chance.name({
                nationality: 'en',
              })} on ${moment(dateCreated).format('LLL')}`}
              size="xs"
              shadow="lg"
              src={`https://i.pravatar.cc/200?img=${
                Math.floor(Math.random() * 10) + 1
              }`}
              mr={2}
            />
            <Text fontSize="xs" color="gray.500">
              Edited{' '}
              {moment(
                momentRandom(new Date(), moment('Apr 15, 2021'))
              ).fromNow()}
            </Text>
            <Spacer />
            <Menu>
              <MenuButton
                as={IconButton}
                size="xs"
                variant="ghost"
                icon={<FontAwesomeIcon icon={iconsExports.faEllipsisH} />}
                color="gray.400"
                _hover={{ color: 'gray.700', bg: 'gray.200' }}
              >
                Actions
              </MenuButton>
              <MenuList>
                <MenuItem
                  icon={<FontAwesomeIcon icon={iconsExports.faClone} />}
                >
                  Duplicate
                </MenuItem>
                <MenuItem
                  icon={<FontAwesomeIcon icon={iconsExports.faShare} />}
                >
                  Access Link
                </MenuItem>
                <MenuDivider />
                <MenuItem
                  color="red"
                  icon={<FontAwesomeIcon icon={iconsExports.faTrashAlt} />}
                >
                  Send to Trash
                </MenuItem>
              </MenuList>
            </Menu>
            {/* {hasComments && (
              <Flex align="center" color="gray.400">
                <Box>
                  <FontAwesomeIcon icon={iconsExports.faComment} size="xs" />
                </Box>
                <Text fontSize="sm" ml={1}>
                  {chance.integer({ min: 1, max: 20 })}
                </Text>
              </Flex>
            )} */}
          </Flex>
        </Box>
      </Flex>
    </GridItem>
  )
}

export const GammaHomeM2 = () => {
  const [sidebar, setSidebar] = useState(false)

  return (
    <Flex bg="white">
      <Flex
        minHeight="100vh"
        p={6}
        py={6}
        direction="column"
        zIndex="1"
        position="fixed"
        overflowY="scroll"
        w="300px"
        bg="white"
        shadow={{
          sm: 'lg',
          md: 'none',
        }}
        transform={
          sidebar
            ? {
                base: 'translate(0,0px)',
                md: 'translate(0,0)',
              }
            : {
                base: 'translate(-100%,0px)',
                md: 'translate(0,0)',
              }
        }
        transition="transform .2s ease"
      >
        <Stack>
          <Flex align="center" h={7}>
            <Text fontSize="lg" fontWeight="600">
              Acme Co.
            </Text>
            <Spacer />
            <Box
              d={{
                sm: 'none',
                md: 'block',
              }}
            >
              <ProfileMenu />
            </Box>
            <Box
              d={{
                sm: 'lg',
                md: 'none',
              }}
            >
              <IconButton
                size="sm"
                variant="ghost"
                icon={<FontAwesomeIcon icon={iconsExports.faTimes} />}
                onClick={() => setSidebar(false)}
              />
            </Box>
          </Flex>
          {/* <InputGroup>
            <InputLeftElement
              pointerEvents="none"
              children={<SearchIcon color="gray.300" />}
            />
            <Input type="text" placeholder="Search" />
            <InputRightElement
              pointerEvents="none"
              children={
                <Text
                  bg="gray.50"
                  borderColor="gray.200"
                  borderWidth="1px"
                  borderStyle="solid"
                  px={1}
                  borderRadius="5px"
                >
                  ⌘K
                </Text>
              }
              w="60px"
              color="gray.400"
              fontSize="sm"
            />
          </InputGroup> */}

          <Button colorScheme="indigo">Make a New Doc</Button>
        </Stack>
        <Text
          mt={6}
          mb={2}
          fontSize="xs"
          fontWeight="700"
          textTransform="uppercase"
          color="gray.500"
        >
          Docs
        </Text>
        <Tabs variant="soft-rounded" orientation="vertical" size="md">
          <TabList w="100%">
            <Tab justifyContent="flex-start">
              <FontAwesomeIcon icon={iconsExports.faClock} />{' '}
              <Text ml={2}>Recenly Viewed</Text>
            </Tab>
            <Tab justifyContent="flex-start">
              <FontAwesomeIcon icon={iconsExports.faUserCircle} />{' '}
              <Text ml={2}>My Docs</Text>
            </Tab>
            {/* <Tab justifyContent="flex-start">
              <FontAwesomeIcon icon={iconsExports.faStar} />{" "}
              <Text ml={2}>Favorites</Text>
            </Tab> */}
            <Tab justifyContent="flex-start">
              <FontAwesomeIcon icon={iconsExports.faAsterisk} />{' '}
              <Text ml={2}>Everything</Text>
            </Tab>
            <Tab justifyContent="flex-start">
              <FontAwesomeIcon icon={iconsExports.faTrashAlt} />{' '}
              <Text ml={2}>Trash</Text>
            </Tab>

            {/* <Text
              mt={6}
              mb={2}
              fontSize="xs"
              fontWeight="700"
              textTransform="uppercase"
              color="gray.500"
            >
              Activity
            </Text>

            <Tab justifyContent="flex-start">
              <FontAwesomeIcon icon={iconsExports.faAt} />{" "}
              <Text ml={2}>Mentions</Text>
            </Tab>
            <Tab justifyContent="flex-start">
              <FontAwesomeIcon icon={iconsExports.faComment} />{" "}
              <Text ml={2}>Comments</Text>
            </Tab> */}
          </TabList>
        </Tabs>
        <Spacer />
        <Flex justify="center" align="flex-end">
          <Box w="35px">{Logo}</Box>
        </Flex>
      </Flex>
      <Flex
        flex="1"
        p={4}
        bg="gray.50"
        borderTopLeftRadius="15px"
        borderBottomLeftRadius="15px"
        direction="column"
        marginLeft={{
          base: '0',
          md: '300px',
        }}
        minH="100vh"
        transition="margin .2s ease"
      >
        <Box
          display={{
            sm: 'block',
            md: 'none',
          }}
        >
          <Flex align="center" mb={2}>
            <IconButton
              variant="ghost"
              icon={<FontAwesomeIcon icon={faBars} />}
              size="sm"
              mr={2}
              ml={2}
              onClick={() => setSidebar(!sidebar)}
            />
            <Flex flex="1" pr={4}>
              <Text fontSize="lg" fontWeight="600">
                Acme Co.
              </Text>
              <Spacer />
              <ProfileMenu />
            </Flex>
          </Flex>
          <Divider />
        </Box>

        <Container maxW="80em">
          <Box mt={2} mb={4}>
            <Text fontSize="lg" fontWeight="600">
              <Box fontSize="md" d="inline-block" mr={2}>
                <FontAwesomeIcon icon={iconsExports.faUserCircle} />
              </Box>
              My Docs
            </Text>
            {/* <Text fontSize="xs" fontWeight="600" color="gray.500">
            5 docs
          </Text> */}
          </Box>

          <Grid
            templateColumns={{
              base: 'repeat(1, 1fr)',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(2, 1fr)',
              lg: 'repeat(3, 1fr)',
              xl: 'repeat(4, 1fr)',
              '2xl': 'repeat(5, 1fr)',
            }}
            gap={6}
          >
            <DocGridItem />
            <DocGridItem />
          </Grid>

          <Box
            d={{
              sm: 'block',
              md: 'none',
            }}
          >
            <Center mt={16}>
              <Box w="35px">{Logo}</Box>
            </Center>
          </Box>
        </Container>
      </Flex>
    </Flex>
  )
}
