import React, { useRef, useEffect, useState, useCallback } from 'react'
import { capitalize, normalizeDate } from '../../../utils/time'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Reactions } from '../Reactions/Reactions-design'

import {
  HStack,
  Box,
  Text,
  Avatar,
  Tooltip,
  Flex,
  ButtonGroup,
  Spacer,
  Button,
  IconButton,
  Link,
  Textarea,
  Stack,
  Collapse,
} from '@chakra-ui/react'
import { useToast } from '@chakra-ui/react'

export const CommentInlineCopyLinkButton = () => {
  return (
    <Tooltip label="Copy link" placement="top">
      <IconButton
        ml={2}
        isRound
        variant="ghost"
        size="xs"
        icon={
          <FontAwesomeIcon
            icon={faLink}
            onClick={() => {
              toast({
                title: 'URL copied.',
                status: 'success',
                duration: 3000,
                position: 'top',
              })
            }}
          />
        }
      />
    </Tooltip>
  )
}

export const CommentsReplyInput = ({ onCancelClick }) => {
  const [replyValue, setReplyValue] = useState(null)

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
            placeholder="Reply to Oscar, Carol and 3 others"
            onChange={(event) => {
              setReplyValue(event.target.value)
            }}
          />
          <Flex>
            <Spacer />
            <ButtonGroup>
              <Button variant="ghost" onClick={onCancelClick}>
                Cancel
              </Button>
              <Button isDisabled={!replyValue}>Reply</Button>
            </ButtonGroup>
          </Flex>
        </Stack>
      </HStack>
    </Box>
  )
}

export const CommentControls = ({
  isEditing,
  setIsEditing,
  isReplying,
  setIsReplying,
  isYou,
  isThread,
}) => {
  return (
    <>
      {isEditing ? (
        <Flex mt={4}>
          <Spacer />
          <ButtonGroup spacing={4}>
            <Button onClick={() => setIsEditing(false)} variant="ghost">
              Cancel
            </Button>
            <Button onClick={() => setIsEditing(false)}>Save comment</Button>
          </ButtonGroup>
        </Flex>
      ) : (
        <Flex mt={4}>
          <Spacer />
          <ButtonGroup variant="ghost" size="sm" spacing={1}>
            {isYou && (
              <>
                <Tooltip label="Edit" placement="top">
                  <IconButton
                    disabled={isReplying}
                    isRound
                    icon={
                      <FontAwesomeIcon
                        icon={faEdit}
                        onClick={() => setIsEditing(true)}
                      />
                    }
                  />
                </Tooltip>
                <Tooltip label="Delete" placement="top">
                  <IconButton
                    isRound
                    icon={
                      <FontAwesomeIcon
                        icon={faTrash}
                        onClick={() =>
                          toast({
                            title: (
                              <Text>
                                Comment deleted.{' '}
                                <Link textDecoration="underline">Undo</Link>
                              </Text>
                            ),
                            status: 'success',
                            duration: 5000,
                            isClosable: false,
                          })
                        }
                      />
                    }
                  />
                </Tooltip>
              </>
            )}

            {isThread ? (
              <Button
                disabled={isReplying}
                leftIcon={<FontAwesomeIcon icon={'reply-all'} />}
                borderRadius="full"
                onClick={() => setIsReplying(true)}
              >
                Reply All
              </Button>
            ) : (
              <Button
                disabled={isReplying}
                leftIcon={<FontAwesomeIcon icon={'reply'} />}
                borderRadius="full"
                onClick={() => setIsReplying(true)}
              >
                Reply
              </Button>
            )}
          </ButtonGroup>
        </Flex>
      )}
    </>
  )
}

export const CommentReplyControls = ({
  isEditing,
  setIsEditing,
  isReplying,
  setIsReplying,
  isYou,
  noReplies,
}) => {
  return (
    <>
      {isEditing ? (
        <Flex mt={4}>
          <Spacer />
          <ButtonGroup spacing={4}>
            <Button onClick={() => setIsEditing(false)} variant="ghost">
              Cancel
            </Button>
            <Button onClick={() => setIsEditing(false)}>Save comment</Button>
          </ButtonGroup>
        </Flex>
      ) : (
        <Flex mt={4}>
          <Spacer />
          <ButtonGroup variant="ghost" size="sm" spacing={0}>
            {isYou && (
              <>
                <Tooltip label="Edit" placement="top">
                  <IconButton
                    disabled={isReplying}
                    isRound
                    icon={
                      <FontAwesomeIcon
                        icon={faEdit}
                        onClick={() => setIsEditing(true)}
                      />
                    }
                  />
                </Tooltip>
                <Tooltip label="Delete" placement="top">
                  <IconButton
                    isRound
                    icon={
                      <FontAwesomeIcon
                        icon={faTrash}
                        onClick={() =>
                          toast({
                            title: (
                              <Text>
                                Comment deleted.{' '}
                                <Link textDecoration="underline">Undo</Link>
                              </Text>
                            ),
                            status: 'success',
                            duration: 5000,
                            isClosable: false,
                          })
                        }
                      />
                    }
                  />
                </Tooltip>
              </>
            )}
          </ButtonGroup>
        </Flex>
      )}
    </>
  )
}

export const CommentReplyItem = ({
  authorName,
  authorImgSrc,
  content,
  date,
  isYou,
}) => {
  const [isReplying, setIsReplying] = useState(false)
  const [isEditing, setIsEditing] = useState(false)

  return (
    <HStack spacing={4} pt={4} align="top" w="100%">
      <Avatar mt={1} name={authorName} src={authorImgSrc} />
      <Stack align="top" w="100%">
        <HStack align="center" w="100%">
          <Text fontWeight="600">
            {authorName} {isYou ? '(You)' : ''}
          </Text>
          <Text fontSize="sm" color="gray.500">
            {capitalize(normalizeDate(date))}
            <CommentInlineCopyLinkButton />
            <Reactions empty={true} size="xs" />
          </Text>
        </HStack>
        {isEditing ? (
          <Textarea bg="white" w="100%">
            {content}
          </Textarea>
        ) : (
          <Text>{content}</Text>
        )}
        <CommentReplyControls
          noReplies={true}
          isEditing={isEditing}
          setIsEditing={setIsEditing}
          isReplying={isReplying}
          setIsReplying={setIsReplying}
          isYou={isYou}
        />
      </Stack>
    </HStack>
  )
}

export const CommentItem = ({
  authorName,
  authorImgSrc,
  content,
  date,
  isYou,
  hasReplies,
}) => {
  const toast = useToast()
  const [isReplying, setIsReplying] = useState(false)
  const [isEditing, setIsEditing] = useState(false)

  return (
    <HStack spacing={4} align="top" w="100%">
      <Avatar mt={1} name={authorName} src={authorImgSrc} />
      <Stack align="top" w="100%">
        <HStack align="center" w="100%">
          <Text fontWeight="600">
            {authorName} {isYou ? '(You)' : ''}
          </Text>
          <Text fontSize="sm" color="gray.500">
            {capitalize(normalizeDate(date))}
            <CommentInlineCopyLinkButton />
            <Reactions empty={true} size="xs" />
          </Text>
        </HStack>
        {isEditing ? (
          <Textarea bg="white" w="100%">
            {content}
          </Textarea>
        ) : (
          <Text>{content}</Text>
        )}
        {hasReplies && (
          <>
            <CommentReplyItem
              date={date}
              content={
                'Quisque id erat sed purus viverra efficitur vel quis risus. Nullam suscipit condimentum est nec luctus. '
              }
              authorName={'Bertram Standifur'}
              authorImgSrc={'https://randomuser.me/api/portraits/men/13.jpg'}
            />
            <CommentReplyItem
              isYou={true}
              date={date}
              content={content}
              authorName={'Suzan Kefauver'}
              authorImgSrc={'https://randomuser.me/api/portraits/women/43.jpg'}
            />
            <CommentReplyItem
              date={date}
              content={content}
              authorName={authorName}
              authorImgSrc={authorImgSrc}
            />
          </>
        )}
        <CommentControls
          isThread={hasReplies}
          isEditing={isEditing}
          setIsEditing={setIsEditing}
          isReplying={isReplying}
          setIsReplying={setIsReplying}
          isYou={isYou}
        />

        <Collapse in={isReplying}>
          <CommentsReplyInput onCancelClick={() => setIsReplying(false)} />
        </Collapse>
      </Stack>
    </HStack>
  )
}
