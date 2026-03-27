import React, { useRef, useEffect, useState, useCallback } from 'react'
import {
  Box,
  IconButton,
  Input,
  InputGroup,
  InputLeftElement,
  InputRightElement,
  Flex,
  Text,
  Heading,
  Button,
  Spacer,
  Stack,
  Tabs,
  TabList,
  Tab,
  Skeleton,
  SkeletonText,
  SkeletonCircle,
} from '@chakra-ui/react'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Logo } from '../Shared/Logo'
import { ProfileMenu } from '../Shared/ProfileMenu-design'
import { faTimes } from '@fortawesome/pro-light-svg-icons'

const SidebarLabel = ({ label }) => {
  return (
    <Text
      mt={6}
      mb={2}
      fontSize="xs"
      fontWeight="700"
      textTransform="uppercase"
      color="gray.500"
    >
      {label}
    </Text>
  )
}

const SidebarTabs = (props) => {
  return (
    <Tabs variant="soft-rounded" orientation="vertical" size="md">
      <TabList w="100%">
        <SidebarLabel label="Docs" />
        <Tab justifyContent="flex-start">
          <FontAwesomeIcon icon={faClock} /> <Text ml={2}>Recenly Viewed</Text>
        </Tab>
        <Tab justifyContent="flex-start">
          <FontAwesomeIcon icon={faUserCircle} /> <Text ml={2}>My Docs</Text>
        </Tab>
        <Tab justifyContent="flex-start">
          <FontAwesomeIcon icon={faStar} /> <Text ml={2}>Favorites</Text>
        </Tab>
        <Tab justifyContent="flex-start">
          <FontAwesomeIcon icon={faAsterisk} /> <Text ml={2}>Everything</Text>
        </Tab>
        <SidebarLabel label="Activity" />

        <Tab justifyContent="flex-start">
          <FontAwesomeIcon icon={faAt} /> <Text ml={2}>Mentions</Text>
        </Tab>
        <Tab justifyContent="flex-start">
          <FontAwesomeIcon icon={faComment} /> <Text ml={2}>Comments</Text>
        </Tab>
      </TabList>
    </Tabs>
  )
}

const SidebarHeader = ({ orgName }) => {
  return (
    <Stack>
      <Flex align="center">
        <Heading fontSize="lg">{orgName}</Heading>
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
            icon={<FontAwesomeIcon icon={faTimes} />}
            onClick={() => setSidebar(false)}
          />
        </Box>
      </Flex>
      <InputGroup>
        <InputLeftElement
          color="gray.400"
          pointerEvents="none"
          children={<FontAwesomeIcon icon={faSearch} />}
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
      </InputGroup>
      <Button colorScheme="indigo">Make a New Doc</Button>
    </Stack>
  )
}

export const HomeSidebar = (args) => {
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
        {args.isLoading ? (
          <>
            <Stack>
              <Flex align="center" h={7}>
                <Skeleton w="100px" height="24px" />

                <Spacer />
                <Box
                  d={{
                    sm: 'none',
                    md: 'block',
                  }}
                >
                  <SkeletonCircle size="24px" />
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
                    icon={<FontAwesomeIcon icon={faTimes} />}
                    onClick={() => setSidebar(false)}
                  />
                </Box>
              </Flex>
              <Skeleton w="100%" height="40px" />
            </Stack>
            <SkeletonText mt={8} noOfLines={1} spacing="4" />{' '}
            <Skeleton w="100%" height="30px" mt={2} />
            <Skeleton w="100%" height="30px" mt={2} />
            <Skeleton w="100%" height="30px" mt={2} />
          </>
        ) : (
          <>
            <SidebarHeader orgName={args.orgName} />
            <SidebarTabs />
          </>
        )}
        <Spacer />
        <Flex justify="center" align="flex-end">
          <Box w="35px">{Logo}</Box>
        </Flex>
      </Flex>
    </Flex>
  )
}
