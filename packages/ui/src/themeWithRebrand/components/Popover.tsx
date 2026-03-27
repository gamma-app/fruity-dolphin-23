import { popoverAnatomy } from '@chakra-ui/anatomy'
import { createMultiStyleConfigHelpers } from '@chakra-ui/react'
import { mode } from '@chakra-ui/theme-tools'

const { definePartsStyle } = createMultiStyleConfigHelpers(popoverAnatomy.keys)

export const Popover = {
  parts: ['content', 'popper', 'body'],
  baseStyle: definePartsStyle((props) => ({
    popper: {
      zIndex: 'popover',
    },
    content: {
      borderRadius: 'xl',
      p: 1,
      borderWidth: '1px',
      borderColor: 'whiteAlpha.600',
      shadow: 'xl',
      color: mode('titanium.900', 'titanium.50')(props),
      bg: mode('white', 'elevation.1')(props),
    },
  })),
  variants: {
    modal: {
      popper: {
        zIndex: 'modalPopover',
      },
    },
    tooltip: {
      popper: {
        zIndex: 'tooltip',
      },
      content: {
        bg: 'blackAlpha.800',
        shadow: 'md',
        color: 'gray.50',
        p: 0,
        borderRadius: 'sm',
        fontSize: 'xs',
        fontWeight: 600,
        border: '0 none',
        w: 'fit-content',
      },
      body: {
        px: '1.5',
        py: 0.5,
        maxW: 'xs',
        w: 'fit-content',
      },
    },

    toolbar: {
      content: {
        width: 'unset',
        px: 4,
        py: 1,
        borderRadius: 'full',
        shadow: 'lg',
      },
      popper: {
        maxWidth: 'unset',
        width: 'unset',
      },
    },
  },
}
