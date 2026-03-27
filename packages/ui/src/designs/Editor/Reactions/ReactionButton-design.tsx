import { Button, Text, Tooltip } from '@chakra-ui/react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
var chance = require('chance').Chance()

import { ReactionsConfig } from './ReactionsConfig-design'

export const ReactionButton = ({
  type,
  count,
  size,
  youDidReact,
  reactions,
  setReactions,
}) => {
  let maxNamesToShow = 3
  let numberOfNamesWeCanShow = Math.min(count, maxNamesToShow)
  if (count <= maxNamesToShow) numberOfNamesWeCanShow = count
  let leftovers = count - numberOfNamesWeCanShow
  const fontSize = size === 'sm' || size === 'xs' ? 'sm' : 'md'

  let reactorsNames = ''
  for (let i = 0; i < numberOfNamesWeCanShow; i++) {
    let name = chance.first()
    if (numberOfNamesWeCanShow > 1) {
      name += ', '
    }
    reactorsNames += name
  }

  let tooltipLabel
  if (!youDidReact) {
    tooltipLabel = (
      <Text align="center">
        {reactorsNames}
        {leftovers > 0 && <>and {leftovers} others</>} reacted with{' '}
        {ReactionsConfig[type].name}
        <Text fontSize="xs" color="gray.300">
          Click to react
        </Text>
      </Text>
    )
  } else {
    if (count === 1) {
      // Only you
      tooltipLabel = (
        <Text align="center">
          You reacted with {ReactionsConfig[type].name}
          <Text fontSize="xs" color="gray.300">
            Click to remove
          </Text>
        </Text>
      )
    } else if (count === 2) {
      // You and someone else
      tooltipLabel = (
        <Text align="center">
          You, {reactorsNames}
          {leftovers > 0 && <>and {leftovers} others</>} reacted with{' '}
          {ReactionsConfig[type].name}
          <Text fontSize="xs" color="gray.300">
            Click to remove
          </Text>
        </Text>
      )
    } else {
      // You and lots of people
      tooltipLabel = (
        <Text align="center">
          You, {reactorsNames}
          {leftovers > 0 && <>and {leftovers} others</>} reacted with{' '}
          {ReactionsConfig[type].name}
          <Text fontSize="xs" color="gray.300">
            Click to remove
          </Text>
        </Text>
      )
    }
  }

  if (count === 0) {
    return null
  }

  return (
    <Tooltip label={tooltipLabel}>
      <Button
        size={size || 'sm'}
        colorScheme={ReactionsConfig[type].colorScheme}
        color={`${ReactionsConfig[type].colorScheme}.500`}
        bg={youDidReact ? `${ReactionsConfig[type].colorScheme}.100` : ``}
        _hover={{
          bg: youDidReact
            ? `${ReactionsConfig[type].colorScheme}.200`
            : `${ReactionsConfig[type].colorScheme}.50`,
        }}
        variant="ghost"
        borderRadius="full"
        px={2}
      >
        <FontAwesomeIcon icon={ReactionsConfig[type].icon} />
        <Text fontSize={fontSize} ml={1}>
          {count}
        </Text>
      </Button>
    </Tooltip>
  )
}
