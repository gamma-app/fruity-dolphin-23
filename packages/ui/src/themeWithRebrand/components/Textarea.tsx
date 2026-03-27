import { defineStyle, defineStyleConfig } from '@chakra-ui/react'

import { baseInputStyles, outlineInputStyles } from './Input'

export const Textarea = defineStyleConfig({
  variants: {
    unstyled: {
      field: {
        border: 'none',
        boxShadow: 'none',
        outline: 'none',

        _focus: {
          border: 'none',
          boxShadow: 'none',
          outline: 'none',
        },

        _focusVisible: {
          border: 'none',
          boxShadow: 'none',
          outline: 'none',
        },

        _hover: {
          border: 'none',
          boxShadow: 'none',
          outline: 'none',
        },
      },
    },
    outline: defineStyle((props) => ({
      ...baseInputStyles(props),
      ...outlineInputStyles(props),
    })),
  },
})
