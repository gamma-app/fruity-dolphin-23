import { modalAnatomy } from '@chakra-ui/anatomy'
import { createMultiStyleConfigHelpers } from '@chakra-ui/react'
import { mode } from '@chakra-ui/theme-tools'

const { definePartsStyle } = createMultiStyleConfigHelpers(modalAnatomy.keys)

export const Modal = {
  parts: ['dialog', 'header', 'body'],

  baseStyle: definePartsStyle((props) => ({
    dialog: {
      bg: mode('white', 'elevation.1')(props),
      shadow: '2xl',
      borderRadius: 'xl',
    },
    header: {
      color: mode('deepocean.950', 'white')(props),
      paddingEnd: '12', // to make space for the close button
    },
    body: {
      color: mode('titanium.900', 'titanium.50')(props),
    },
  })),
}
