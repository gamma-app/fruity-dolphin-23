import { defineStyle } from '@chakra-ui/react'
import { mode } from '@chakra-ui/theme-tools'

export const Divider = {
  baseStyle: defineStyle((props) => ({
    borderColor: mode('titanium.100', 'titanium.700')(props),
  })),
}
