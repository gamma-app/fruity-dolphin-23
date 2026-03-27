import { defineStyle } from '@chakra-ui/react'
import { mode } from '@chakra-ui/theme-tools'

export const Heading = {
  baseStyle: defineStyle((props) => ({
    color: mode('deepocean.950', 'white')(props),
    fontWeight: 800,
    fontFeatureSettings: "'ss02'", // Neutral style set
    lineHeight: 1.25,
  })),
  sizes: {
    '4xl': {
      fontFamily: 'heading',
    },
    '3xl': {
      fontFamily: 'heading',
    },
    '2xl': {
      fontFamily: 'heading',
    },
    xl: {
      fontFamily: 'heading',
    },
    lg: {
      fontFamily: 'body',
    },
    md: {
      fontFamily: 'body',
    },
    sm: {
      fontFamily: 'body',
    },
    xs: {
      fontFamily: 'body',
    },
  },
}
