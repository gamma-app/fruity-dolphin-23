import { cardAnatomy } from '@chakra-ui/anatomy'
import { createMultiStyleConfigHelpers } from '@chakra-ui/react'
import { mode } from '@chakra-ui/theme-tools'

const { definePartsStyle, defineMultiStyleConfig } =
  createMultiStyleConfigHelpers(cardAnatomy.keys)

export const Card = defineMultiStyleConfig({
  baseStyle: definePartsStyle((props) => ({
    container: {
      backgroundColor: mode('white', 'gray.800')(props),
      borderRadius: 'lg',
      color: mode('gray.800', 'white')(props),
      borderWidth: '1px',
      borderColor: mode('gray.200', 'gray.900')(props),
    },
  })),
})
