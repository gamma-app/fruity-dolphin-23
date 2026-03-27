import React, { useState, useRef } from 'react'
import {
  Box,
  Container,
  Input,
  InputGroup,
  Text,
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverArrow,
  HStack,
  Fade,
} from '@chakra-ui/react'
import { ToolbarButton } from './Toolbar/toolbar-design'

export const LinkContextToolbar = ({ url, isOpen }) => {
  const initialFocusRef = React.useRef(undefined)
  const [value, setValue] = useState(url)

  return (
    <Container>
      <Popover
        variant="toolbar"
        initialFocusRef={initialFocusRef}
        isOpen={isOpen}
      >
        <PopoverTrigger>
          <Text
            display="inline"
            color="blue.500"
            textDecoration="underline"
            outline="none"
          >
            ipsum dolor sit amet, consectetur
          </Text>
        </PopoverTrigger>
        <PopoverContent>
          <PopoverArrow />
          <HStack spacing={4}>
            <InputGroup>
              <Input
                ref={initialFocusRef}
                placeholder="Paste or type a link"
                value={value}
                size="sm"
                onChange={(event) => setValue(event.currentTarget.value)}
                width="250px"
              />
            </InputGroup>
            <HStack spacing={1}>
              <ToolbarButton
                label="Remove link"
                shortcut="⌘K"
                icon={faUnlink}
              />
              <ToolbarButton
                label="Visit link"
                icon={faExternalLink}
                isDisabled={!value}
              />
            </HStack>
          </HStack>
        </PopoverContent>
      </Popover>{' '}
      adipiscing elit. Cras in quam consequat, tincidunt quam nec, venenatis
      arcu. Nulla quis justo eros. Donec sed aliquam purus. Praesent nec lorem
      nec lorem iaculis vestibulum. Integer cursus pretium purus, sed semper
      risus imperdiet nec.
    </Container>
  )
}
