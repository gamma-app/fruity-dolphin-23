import { Button, Text, Tooltip } from '@chakra-ui/react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

export const ToolbarTooltip = (props) => {
  return (
    <Tooltip
      placement="top"
      label={
        <>
          {props.label}
          {props.shortcut && (
            <Text display="inline" ml={3} color="gray.500">
              {props.shortcut}
            </Text>
          )}
        </>
      }
    >
      {props.children}
    </Tooltip>
  )
}

export const ToolbarButton = (props) => {
  return (
    <ToolbarTooltip label={props.label} shortcut={props.shortcut}>
      <Button
        disabled={props.disabled}
        color={props.color}
        variant={props.isActive ? 'activeToolbar' : 'toolbar'}
        onClick={props.onClick}
      >
        <FontAwesomeIcon icon={props.icon} />
      </Button>
    </ToolbarTooltip>
  )
}
