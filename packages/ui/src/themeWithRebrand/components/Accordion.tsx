import { accordionAnatomy } from '@chakra-ui/anatomy'
import { createMultiStyleConfigHelpers } from '@chakra-ui/react'
import { mode } from '@chakra-ui/theme-tools'

const { definePartsStyle, defineMultiStyleConfig } =
  createMultiStyleConfigHelpers(accordionAnatomy.keys)

export const Accordion = defineMultiStyleConfig({
  baseStyle: definePartsStyle((props) => ({
    container: {
      borderColor: mode('gray.200', 'whiteAlpha.300')(props),
    },
    root: {
      bg: mode('white', 'titanium.950')(props),
    },
    button: {
      borderRadius: 'md',
      _hover: {
        bg: mode('titanium.50', 'elevation.4')(props),
      },
      _active: {
        bg: mode('titanium.100', 'elevation.5')(props),
      },
      _disabled: {
        bg: mode('white', 'titanium.950')(props),
      },
    },
  })),
})
