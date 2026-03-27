import { formErrorAnatomy } from '@chakra-ui/anatomy'
import { createMultiStyleConfigHelpers } from '@chakra-ui/react'
import { mode } from '@chakra-ui/theme-tools'

const { definePartsStyle, defineMultiStyleConfig } =
  createMultiStyleConfigHelpers(formErrorAnatomy.keys)

export const FormError = defineMultiStyleConfig({
  baseStyle: definePartsStyle((props) => ({
    text: {
      color: mode('red.600', 'red.500')(props),
    },
  })),
})
