import {
  Box,
  ButtonGroup,
  Center,
  IconButton,
  Button,
  Tooltip,
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverArrow,
} from '@chakra-ui/react'
import {
  faCheck,
  faCheckCircle,
  faHeart,
  faQuestion,
  faSmilePlus,
  faTimesSquare,
} from '@fortawesome/pro-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { max } from 'date-fns'
var chance = require('chance').Chance()

import { ReactionsConfig } from './ReactionsConfig-design'
import { ReactionButton } from './ReactionButton-design'
import { useState } from 'react'

export const ReactionToolbarButton = ({ color, label, icon }) => {
  return (
    <Tooltip placement="top" label={label}>
      <Button color={color} variant="toolbar">
        <FontAwesomeIcon icon={icon} />
      </Button>
    </Tooltip>
  )
}

export const ReactionToolbar = () => {
  return (
    <ButtonGroup spacing={1} px={4}>
      {Object.keys(ReactionsConfig).map((key) => (
        <ReactionToolbarButton
          color={`${ReactionsConfig[key].colorScheme}.500`}
          label={ReactionsConfig[key].name}
          icon={ReactionsConfig[key].icon}
        />
      ))}
    </ButtonGroup>
  )
}

export const ReactionsPopover = ({ size, reactions, setReactions }) => {
  return (
    <Popover placement="top">
      <Tooltip placement="bottom" label="Add reaction">
        <Box display="inline-block">
          <PopoverTrigger>
            <IconButton
              size={size || 'sm'}
              isRound={true}
              variant="ghost"
              // Should be themed...
              // color="gray.400"
              // colorScheme="gray"
              // _hover={{
              //     color: "gray.600",
              //     bg: "gray.50",
              // }}
              icon={<FontAwesomeIcon icon={faSmilePlus} />}
            ></IconButton>
          </PopoverTrigger>
        </Box>
      </Tooltip>
      <PopoverContent
        shadow="lg"
        bg="white"
        borderRadius="full"
        w="auto"
        minW="0px"
      >
        <PopoverArrow />
        <ReactionToolbar reactions={reactions} setReactions={setReactions} />
      </PopoverContent>
    </Popover>
  )
}

export const Reactions = ({ size, empty }) => {
  const reactions = [
    {
      type: 'heart',
      count: 7,
      youDidReact: true,
    },
    {
      type: 'question',
      count: 1,
      youDidReact: true,
    },
    {
      type: 'smile',
      count: 3,
      youDidReact: false,
    },
    {
      type: 'thumbsUp',
      count: 1,
      youDidReact: false,
    },
    {
      type: 'approve',
      count: 12,
      youDidReact: false,
    },
    {
      type: 'disapprove',
      count: 0,
      youDidReact: false,
    },
  ]

  return (
    <ButtonGroup>
      {!empty &&
        reactions.map((reaction, index) => (
          <ReactionButton
            youDidReact={reaction.youDidReact}
            count={reaction.count}
            type={reaction.type}
            size={size}
          />
        ))}
      <ReactionsPopover size={size} />
    </ButtonGroup>
  )
}

export const ReactionsStoryWrapper = ({ size }) => {
  // Simple wrapper component to pad the story. Not part of the *actual* component.\
  return (
    <Box p={16}>
      <Center>
        <Reactions size={size} />
      </Center>
    </Box>
  )
}
