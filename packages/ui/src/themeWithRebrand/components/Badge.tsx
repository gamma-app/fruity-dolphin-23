import { defineStyle } from '@chakra-ui/react'

export const Badge = {
  baseStyle: {
    fontWeight: 700,
    borderRadius: 'md',
    py: 0.5,
    px: 1.5,
    h: 'fit-content',
    w: 'fit-content',
  },
  variants: {
    business: {
      bg: 'gradient.brand.bg',
      color: 'white',
    },
    team: {
      bg: 'gradient.brand.bg',
      color: 'white',
    },
    ultra: {
      bg: 'gradient.prism',
      color: 'white',
    },
    pro: {
      bg: 'gradient.brand.bg',
      color: 'white',
    },
    plus: {
      bg: 'deepocean.300',
      color: 'deepocean.950',
    },
    free: {
      bg: 'spacedust.50',
      color: 'titanium.950',
    },
    subtle: defineStyle((props) => {
      const { colorScheme: c } = props

      switch (c) {
        case 'red':
        case 'gray':
          return {
            bg: `${c}.100`,
            color: `${c}.600`,
          }
        case 'orange':
        case 'pink':
        case 'purple':
          return {
            bg: `${c}.100`,
            color: `${c}.700`,
          }
        case 'green':
          return {
            bg: `${c}.100`,
            color: `${c}.800`,
          }
        case 'teal':
        case 'cyan':
        case 'yellow':
        default:
          return {
            bg: `${c}.100`,
            color: `${c}.900`,
          }
      }
    }),
    solid: defineStyle((props) => {
      const { colorScheme: c } = props

      switch (c) {
        case 'pink':
        case 'purple':
          return {
            bg: `${c}.500`,
            color: 'white',
          }
        case 'red':
        case 'orange':
        case 'green':
        case 'gray':
          return {
            bg: `${c}.600`,
            color: 'white',
          }
        case 'yellow':
        case 'cyan':
        case 'teal':
        default:
          return {
            bg: `${c}.400`,
            color: `${c}.950`,
          }
      }
    }),
  },
  defaultProps: {
    colorScheme: 'deepocean',
    variant: 'subtle',
  },
}
