import { drawerAnatomy } from '@chakra-ui/anatomy'
import { createMultiStyleConfigHelpers } from '@chakra-ui/react'
import { mode } from '@chakra-ui/theme-tools'

const { definePartsStyle, defineMultiStyleConfig } =
  createMultiStyleConfigHelpers(drawerAnatomy.keys)

export const Drawer = defineMultiStyleConfig({
  baseStyle: definePartsStyle((props) => ({
    dialog: {
      bg: mode('white', 'titanium.950')(props),
      shadow: '2xl',
      border: 'none',
      // borderTopRadius: 'lg',
    },
    header: {
      color: mode('deepocean.950', 'white')(props),
    },
    body: {
      color: mode('titanium.900', 'titanium.50')(props),
    },
  })),
})
