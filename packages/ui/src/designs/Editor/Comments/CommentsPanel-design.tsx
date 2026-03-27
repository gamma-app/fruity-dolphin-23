import React, { useRef, useEffect, useState, useCallback } from 'react'
import { capitalize, normalizeDate } from '../../../utils/time'

import {
  Box,
  HStack,
  VStack,
  StackDivider,
  Flex,
  Text,
  Stack,
  Button,
  ButtonGroup,
  Tooltip,
  Container,
  Avatar,
  Spacer,
  Collapse,
  Textarea,
} from '@chakra-ui/react'
import { useDisclosure } from '@chakra-ui/react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

import { CommentItem } from './CommentItem-design'

export const CommentsInput = ({ replyValue, setReplyValue }) => {
  return (
    <Box mt={2}>
      <HStack spacing={4} align="top">
        <Avatar
          mt={1}
          name="Suzan Kefauver"
          src="https://randomuser.me/api/portraits/women/43.jpg"
        />
        <Stack align="top" w="100%">
          <HStack align="center">
            <Text fontWeight="600">Suzan Kefauver</Text>
          </HStack>
          <Textarea
            bg="white"
            placeholder="Say something"
            onChange={(event) => {
              setReplyValue(event.target.value)
            }}
          />
          <Flex>
            <Spacer />
            <ButtonGroup>
              <Button disabled={!replyValue}>Add comment</Button>
            </ButtonGroup>
          </Flex>
        </Stack>
      </HStack>
    </Box>
  )
}

export const CommentsPanel = ({ open }) => {
  const { isOpen, onOpen, onClose, onToggle } = useDisclosure()
  const [replyValue, setReplyValue] = useState('')
  useEffect(() => {
    if (open) {
      onOpen
    } else {
      onClose
    }
  }, [open])

  return (
    <>
      <Tooltip
        label={isOpen ? 'Hide Comments' : 'Show Comments'}
        placement="top"
      >
        <Button
          mb={4}
          rightIcon={
            <Box
              transition="transform 250ms ease-out"
              transform={isOpen ? 'rotate(-180deg)' : 'none'}
            >
              <FontAwesomeIcon icon={faChevronDown} />
            </Box>
          }
          size="sm"
          colorScheme="gray"
          borderRadius="999px"
          onClick={onToggle}
        >
          3 Comments
        </Button>
      </Tooltip>

      <Collapse in={true} animateOpacity>
        <Box bg="gray.50" pos="relative">
          {/* Nubbin */}
          <Box
            pos="absolute"
            left="60px"
            top="-6px"
            w="12px"
            h="12px"
            bg="gray.50"
            transform="rotate(45deg)"
          />
          <Container py={12}>
            <VStack divider={<StackDivider />} spacing={6} align="right">
              <CommentItem
                authorName="Malcolm Bourdeau"
                authorImgSrc="https://randomuser.me/api/portraits/men/32.jpg"
                content="Aliquam fringilla venenatis ipsum, nec commodo magna mattis
                                sit amet. Cras sit amet nisi non ligula placerat lacinia in
                                sagittis nunc. Nullam tincidunt augue ut neque vestibulum
                                sodales."
                date={new Date().toISOString()}
                hasReplies={true}
              ></CommentItem>
              <CommentItem
                isYou={true}
                authorName="Suzan Kefauver"
                authorImgSrc="https://randomuser.me/api/portraits/women/43.jpg"
                content="Donec ultrices dolor turpis, at elementum odio sagittis vitae.
                                Morbi maximus orci nec lorem tristique, sit amet sagittis
                                neque sodales. Integer sodales elit eros, id vehicula sapien
                                cursus sit amet. Pellentesque aliquet iaculis neque, eu
                                convallis urna posuere pretium. Morbi aliquam, arcu vel
                                convallis mollis, arcu magna viverra leo, et viverra orci elit
                                id leo. Praesent quis felis sit amet erat hendrerit dictum vel
                                vel justo. Vestibulum id pellentesque velit. Etiam ut mollis
                                eros. Curabitur sodales Sed hendrerit consectetur odio"
                date={new Date().toISOString()}
              ></CommentItem>
              <CommentsInput
                setReplyValue={setReplyValue}
                replyValue={replyValue}
              />
            </VStack>
          </Container>
        </Box>
      </Collapse>
    </>
  )
}
