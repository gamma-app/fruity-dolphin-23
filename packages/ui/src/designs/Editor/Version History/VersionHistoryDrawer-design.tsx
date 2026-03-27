import {
  Spinner,
  Tabs,
  Badge,
  TabList,
  Tab,
  Drawer,
  DrawerBody,
  DrawerFooter,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  Skeleton,
  SkeletonText,
  Center,
  Box,
  Flex,
  Text,
  Button,
  ButtonGroup,
  useDisclosure,
  useToast,
} from '@chakra-ui/react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useState, useEffect } from 'react'
var chance = require('chance').Chance()

var groupBy = function (xs, key) {
  return xs.reduce(function (rv, x) {
    ;(rv[x[key]] = rv[x[key]] || []).push(x)
    return rv
  }, {})
}

const RevisionsTabItem = ({ who, when, isCurrentRevision, onClick }) => {
  return (
    <Tab direction="column" borderRadius="base" border="none" onClick={onClick}>
      <Box flex="1" textAlign="left">
        <Text fontSize="sm">
          {when.calendar(null, {
            lastWeek: 'MMMM Do YYYY, h:mm A',
            sameElse: 'MMMM Do YYYY, h:mm A',
          })}
        </Text>

        <Text fontSize="xs">{who}</Text>
        {isCurrentRevision && (
          <Badge colorScheme="green" fontSize="xs">
            <FontAwesomeIcon icon={faCheck} /> Current Version
          </Badge>
        )}
      </Box>
    </Tab>
  )
}

export const VersionHistoryDrawer = ({ revisions, isLoading, startOpen }) => {
  const toast = useToast()
  const { isOpen, onOpen, onClose } = useDisclosure()
  const numberOfRevisions = revisions.length
  const groupedRevisions = groupBy(revisions, 'dateGroup')
  const [isContentLoaded, setIsContentLoaded] = useState(false)
  const [revisionsAreLoaded, setRevisionsAreLoaded] = useState(false)
  const [restoreSuccessful, setRestoreSuccessful] = useState(false)

  useEffect(() => {
    onOpen()
  }, [startOpen])

  useEffect(() => {
    setTimeout(() => {
      onOpen()
      setRestoreSuccessful(false)
    }, 2500)
  }, [isOpen])

  useEffect(() => {
    if (restoreSuccessful) {
      toast({
        title: 'Restored Document',
        description: 'Document restored to June 15th, 2021 at 3:31 PM',
        status: 'success',
        duration: 5000,
        isClosable: true,
      })

      setTimeout(() => {
        onOpen()
        setRestoreSuccessful(false)
      }, 5000)
    }
  }, [restoreSuccessful])

  if (isLoading === false) {
    useEffect(() => {
      let revisionsLoadingTime = chance.integer({ min: 1000, max: 2000 })
      let contentLoadingTime = chance.integer({
        min: revisionsLoadingTime,
        max: revisionsLoadingTime + 1000,
      })

      // Fake loading
      setRevisionsAreLoaded(false)
      setTimeout(() => {
        setRevisionsAreLoaded(true)
      }, revisionsLoadingTime)

      setIsContentLoaded(false)
      setTimeout(() => {
        setIsContentLoaded(true)
      }, contentLoadingTime)
    }, [isOpen])
  }

  return (
    <Drawer
      placement="bottom"
      onClose={onClose}
      isOpen={isOpen}
      trapFocus={false}
      isFullHeight={true}
    >
      <DrawerOverlay />
      <DrawerContent borderTopRadius="xl" h="calc(100vh - 24px)">
        <DrawerCloseButton />
        <DrawerHeader borderBottom="1px solid #000" borderColor="gray.200">
          {revisionsAreLoaded ? (
            <>
              <Text mt={1}>
                {numberOfRevisions} Versions over the last 7 days
              </Text>
              <Text
                color="gray.500"
                fontSize="sm"
                fontWeight="normal"
                letterSpacing="normal"
              >
                Untitled doc, created by {revisions[0].who} on{' '}
                {revisions[revisions.length - 1].when.format(
                  'MMMM Do YYYY, h:mm A'
                )}
              </Text>
            </>
          ) : (
            <>
              <Skeleton w="350px" h={12}></Skeleton>
              <SkeletonText mt={3} w={64} noOfLines={1} />
            </>
          )}
        </DrawerHeader>
        <DrawerBody p={0}>
          <Flex direction="row" h="100%">
            <Box p={2} w={64} overflowY="scroll" bg="gray.50">
              <Tabs variant="soft-rounded" orientation="vertical" size="md">
                {revisionsAreLoaded ? (
                  <TabList w="100%">
                    {Object.keys(groupedRevisions).map(function (
                      keyName,
                      keyIndex
                    ) {
                      return (
                        <>
                          <Text
                            mb={2}
                            fontSize="xs"
                            fontWeight="700"
                            textTransform="uppercase"
                            color="gray.500"
                            px={4}
                            py={2}
                            m={0}
                            mt={2}
                          >
                            {keyName}
                          </Text>
                          {groupedRevisions[keyName].map((revision, index) => (
                            <RevisionsTabItem
                              onClick={() => {
                                setIsContentLoaded(false)
                                setTimeout(() => {
                                  setIsContentLoaded(true)
                                }, chance.integer({ min: 1000, max: 2000 }))
                              }}
                              isCurrentRevision={revision.isCurrentRevision}
                              who={revision.who}
                              when={revision.when}
                            />
                          ))}
                        </>
                      )
                    })}
                  </TabList>
                ) : (
                  <TabList w="100%" ml={4}>
                    <Skeleton h={16} />
                    <Skeleton h={16} mt={2} />
                    <Skeleton h={16} mt={2} />
                    <Skeleton h={16} mt={2} />
                    <Skeleton h={16} mt={2} />
                    <Skeleton h={16} mt={2} />
                    <Skeleton h={16} mt={2} />
                    <Skeleton h={16} mt={2} />
                  </TabList>
                )}
              </Tabs>
            </Box>
            <Box flex={1} bg="gray.50" overflowY="scroll">
              {isContentLoaded ? (
                <Center h="100%">
                  <Text fontSize="xl" color="gray.300">
                    Read-Only Document
                  </Text>
                </Center>
              ) : (
                <Center h="100%">
                  <Spinner color="gray.500" />
                </Center>
              )}
            </Box>
          </Flex>
        </DrawerBody>
        <DrawerFooter borderTop="1px solid #000" borderColor="gray.200">
          <ButtonGroup spacing={4}>
            <Button
              variant="ghost"
              colorScheme="gray"
              onClick={() => {
                onClose()
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
                onClose()
                setRestoreSuccessful(true)
              }}
            >
              Restore
            </Button>
          </ButtonGroup>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
