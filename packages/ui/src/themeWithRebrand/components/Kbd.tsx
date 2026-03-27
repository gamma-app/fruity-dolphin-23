import { defineStyle } from '@chakra-ui/react'
import { mode } from '@chakra-ui/theme-tools'

export const Kbd = {
  baseStyle: defineStyle((props) => ({
    color: mode('titanium.800', 'white')(props),
    borderColor: mode('titanium.300', 'titanium.600')(props),
    bg: mode('titanium.50', 'titanium.800')(props),
  })),
}
