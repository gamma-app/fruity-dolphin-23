import {
  Alert,
  AlertIcon,
  Box,
  Collapse,
  Flex,
  Button,
  Input,
  Text,
  Circle,
  Avatar,
  Menu,
  MenuButton,
  MenuList,
  MenuItemOption,
  MenuOptionGroup,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Stack,
  Table,
  Tbody,
  Tr,
  Td,
} from '@chakra-ui/react'
import { useClipboard } from '@chakra-ui/react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useState } from 'react'

const PermissionsMenu = (props) => (
  <Menu>
    <MenuButton
      as={Button}
      size="sm"
      rightIcon={<FontAwesomeIcon icon={faChevronDown} />}
      disabled={props.permission === 'Owner'}
      {...props}
    >
      {
        {
          Owner: 'Owner',
          none: 'No access',
          comment: 'Comment',
          edit: 'Edit',
          view: 'View',
        }[props.permission]
      }
    </MenuButton>
    <MenuList textAlign="left">
      <MenuOptionGroup
        defaultValue={props.who === 'public' ? 'none' : 'edit'}
        title="Permissions"
        type="radio"
      >
        {props.who === 'public' && (
          <>
            <MenuItemOption
              value="view"
              alignItems="start"
              pt={3}
              onClick={() => {
                props.permissionSetter('view')
              }}
            >
              <Text mt={-1}>View</Text>
              <Text fontSize="sm" color="gray.500" mt={1}>
                Can view and read comments, but not edit.
              </Text>
            </MenuItemOption>
            <MenuItemOption
              value="none"
              alignItems="start"
              pt={3}
              onClick={() => {
                props.permissionSetter('none')
              }}
            >
              <Text mt={-1}>No access</Text>
              <Text fontSize="sm" color="gray.500" mt={1}>
                Cannot view or edit.
              </Text>
            </MenuItemOption>
          </>
        )}
        {props.who !== 'public' && (
          <>
            <MenuItemOption
              value="edit"
              alignItems="start"
              pt={3}
              onClick={() => {
                props.permissionSetter('edit')
              }}
            >
              <Text mt={-1}>Edit</Text>
              <Text fontSize="sm" color="gray.500" mt={1}>
                Can view and edit, but not share with others.
              </Text>
            </MenuItemOption>
            <MenuItemOption
              value="comment"
              alignItems="start"
              pt={3}
              onClick={() => {
                props.permissionSetter('comment')
              }}
            >
              <Text mt={-1}>Comment</Text>
              <Text fontSize="sm" color="gray.500" mt={1}>
                Can view and leave comments, but not edit.
              </Text>
            </MenuItemOption>
            <MenuItemOption
              value="none"
              alignItems="start"
              pt={3}
              onClick={() => {
                props.permissionSetter('none')
              }}
            >
              <Text mt={-1}>No Access</Text>
              <Text fontSize="sm" color="gray.500" mt={1}>
                Cannot view or edit.
              </Text>
            </MenuItemOption>
          </>
        )}
      </MenuOptionGroup>
    </MenuList>
  </Menu>
)

export const ShareDocumentModal = ({
  isOpen,
  onClose,
  orgPermissionInitalValue,
  publicPermissionInitialValue,
}) => {
  const { hasCopied, onCopy } = useClipboard('Secret URL')
  const [orgPermission, setOrgPermission] = useState(orgPermissionInitalValue)
  const [publicPermission, setPublicPermission] = useState(
    publicPermissionInitialValue
  )

  return (
    <Modal closeOnOverlayClick={true} isOpen={isOpen} trapFocus={false}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Share Untitled doc</ModalHeader>
        <ModalCloseButton />
        <ModalBody pb={6}>
          <Table variant="simple" p={0} mx={-6} w="calc(100% + 3rem)">
            <Tbody>
              <Tr>
                <Td>
                  <Flex alignItems="center">
                    <Avatar
                      name="Sarah Stiener"
                      src="https://images.unsplash.com/photo-1502378735452-bc7d86632805?ixlib=rb-0.3.5&q=80&fm=jpg&crop=faces&fit=crop&h=200&w=200&s=aa3a807e1bbdfd4364d1f449eaa96d82"
                      size="sm"
                    ></Avatar>

                    <Text ml={3}>Sarah Steiner (You)</Text>
                  </Flex>
                </Td>
                <Td isNumeric>
                  <PermissionsMenu permission="Owner" />
                </Td>
              </Tr>
              <Tr verticalAlign="top">
                <Td
                  border={
                    publicPermission == 'view' && orgPermission == 'none'
                      ? 'none'
                      : ''
                  }
                >
                  <Flex alignItems="center">
                    <Circle
                      color="gray.700"
                      textAlign="center"
                      bg="gray.200"
                      size="32px"
                    >
                      <FontAwesomeIcon size="md" icon={faBuilding} />
                    </Circle>
                    <Text ml={3}>Everyone at Acme Co</Text>
                  </Flex>
                </Td>
                <Td
                  border={
                    publicPermission == 'view' && orgPermission == 'none'
                      ? 'none'
                      : ''
                  }
                  isNumeric
                >
                  <PermissionsMenu
                    permission={orgPermission}
                    permissionSetter={setOrgPermission}
                  />
                </Td>
              </Tr>
              <Tr>
                <Td colSpan="2" border="none" m={0} p={0}>
                  <Collapse
                    in={publicPermission == 'view' && orgPermission == 'none'}
                    animateOpacity
                  >
                    <Alert status="error" px={6}>
                      <AlertIcon />
                      This document has public comment access, so we'll allow
                      everyone at Acme Co to view as well.
                    </Alert>
                  </Collapse>
                </Td>
              </Tr>

              <Tr>
                <Td>
                  <Flex alignItems="center">
                    <Circle
                      color="gray.700"
                      textAlign="center"
                      bg="gray.200"
                      size="32px"
                    >
                      {' '}
                      <FontAwesomeIcon size="lg" icon={faGlobeAmericas} />
                    </Circle>
                    <Text ml={3}>Public</Text>
                  </Flex>
                </Td>
                <Td isNumeric>
                  <PermissionsMenu
                    who="public"
                    permission={publicPermission}
                    permissionSetter={setPublicPermission}
                  />
                </Td>
              </Tr>
            </Tbody>
          </Table>
          <Box mt={4}>
            <Text>Access Link</Text>
            <Flex mt={4}>
              <Input
                size="sm"
                variant="filled"
                value={
                  'https://gamma.app/acme-co/docs/untitled-doc-0IvgSPgqcSZb2NQsGc2QlnG7'
                }
                isReadOnly
                placeholder="Welcome"
              />
              <Button size="sm" onClick={onCopy} ml={2} variant="outline">
                {hasCopied ? 'Copied' : 'Copy'}
              </Button>
            </Flex>
          </Box>
        </ModalBody>
        <ModalFooter>
          <Stack spacing={2} direction="row" align="center">
            <Button>Done</Button>
          </Stack>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}
