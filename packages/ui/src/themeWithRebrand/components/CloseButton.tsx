import { defineStyle } from '@chakra-ui/react'
import { mode } from '@chakra-ui/theme-tools'

import { Button } from './Button'

export const CloseButton = {
  baseStyle: defineStyle((props) => ({
    ...Button?.variants?.ghost(props),
    borderRadius: 'full',
  })),
  variants: {
    // used inside of solid Alert variants
    'solid-alert': defineStyle((props) => ({
      color: 'white',

      _hover: {
        color: mode('deepocean.950', 'titanium.300')(props),
      },
    })),
  },
}
