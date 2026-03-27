import { alertAnatomy } from '@chakra-ui/anatomy'
import { createMultiStyleConfigHelpers, defineStyle } from '@chakra-ui/react'
import { mode } from '@chakra-ui/theme-tools'

const { definePartsStyle, defineMultiStyleConfig } =
  createMultiStyleConfigHelpers(alertAnatomy.keys)

// colorScheme will take precedence over status if both are specified. ie. if status="success" but colorScheme="pink", the alert will be pink. this is to match the behavior of the chakra alert component and because the AlertIcon pulls from the status of the Alert.

// the following is a list of statuses and their corresponding color schemes:
// {
//   error: 'red',
//   warning: 'orange',
//   success: 'green',
//   info: 'deepocean', // default
//   loading: 'blue',
// }
// // NOTE: chakra uses blue for loading, but we want to use gray loading alerts, so add colorScheme: gray as a current workaround

export const Alert = defineMultiStyleConfig({
  baseStyle: definePartsStyle({
    container: {
      fontSize: 'sm',
      borderRadius: 'base',
    },
    icon: {
      alignSelf: 'flex-start',
    },
    description: {
      lineHeight: 'base',
    },
  }),
  variants: {
    subtle: defineStyle((props) => {
      const c = props.colorScheme

      switch (c) {
        case 'red':
        case 'gray':
          return {
            container: {
              bg: mode(`${c}.100`, `${c}.900`)(props),
              color: mode(`${c}.700`, `${c}.200`)(props),
            },
            icon: {
              color: mode(`${c}.600`, `${c}.400`)(props),
            },
          }
        case 'orange':
          return {
            container: {
              bg: mode(`${c}.100`, `${c}.950`)(props),
              color: mode(`${c}.700`, `${c}.300`)(props),
            },
            icon: {
              color: mode(`${c}.700`, `${c}.300`)(props),
            },
          }
        case 'green':
        case 'pink':
          return {
            container: {
              bg: mode(`${c}.100`, `${c}.950`)(props),
              color: mode(`${c}.800`, `${c}.300`)(props),
            },
            icon: {
              color: mode(`${c}.700`, `${c}.300`)(props),
            },
          }
        case 'deepocean':
        case 'blue':
        default:
          return {
            container: {
              bg: mode(`${c}.100`, `${c}.950`)(props),
              color: mode(`${c}.950`, `${c}.300`)(props),
            },
            icon: {
              color: mode(`${c}.800`, `${c}.300`)(props),
            },
          }
      }
    }),
    solid: defineStyle((props) => {
      const c = props.colorScheme

      switch (c) {
        case 'deepocean':
        case 'blue':
          return {
            container: {
              bg: `${c}.700`,
              color: 'white',
            },
            icon: {
              color: 'white',
            },
          }
        case 'red':
        case 'orange':
        case 'green':
        case 'gray':
          return {
            container: {
              bg: `${c}.600`,
              color: 'white',
            },
            icon: {
              color: 'white',
            },
          }
        case 'pink':
        default:
          return {
            container: {
              bg: `${c}.500`,
              color: 'white',
            },
            icon: {
              color: 'white',
            },
          }
      }
    }),
    'left-accent': defineStyle((props) => {
      // these styles are the same as the subtle variant, but with a left border
      const c = props.colorScheme

      switch (c) {
        case 'red':
        case 'gray':
          return {
            container: {
              bg: mode(`${c}.100`, `${c}.900`)(props),
              color: mode(`${c}.700`, `${c}.200`)(props),
              borderLeftColor: mode(`${c}.600`, `${c}.400`)(props),
            },
            icon: {
              color: mode(`${c}.600`, `${c}.400`)(props),
            },
          }
        case 'orange':
          return {
            container: {
              bg: mode(`${c}.100`, `${c}.950`)(props),
              color: mode(`${c}.700`, `${c}.300`)(props),
              borderLeftColor: mode(`${c}.700`, `${c}.300`)(props),
            },
            icon: {
              color: mode(`${c}.700`, `${c}.300`)(props),
            },
          }
        case 'green':
        case 'pink':
          return {
            container: {
              bg: mode(`${c}.100`, `${c}.950`)(props),
              color: mode(`${c}.800`, `${c}.300`)(props),
              borderLeftColor: mode(`${c}.700`, `${c}.300`)(props),
            },
            icon: {
              color: mode(`${c}.700`, `${c}.300`)(props),
            },
          }
        case 'deepocean':
        case 'blue':
        default:
          return {
            container: {
              bg: mode(`${c}.100`, `${c}.950`)(props),
              color: mode(`${c}.950`, `${c}.300`)(props),
              borderLeftColor: mode(`${c}.800`, `${c}.300`)(props),
            },
            icon: {
              color: mode(`${c}.800`, `${c}.300`)(props),
            },
          }
      }
    }),
  },
  defaultProps: {
    variant: 'subtle',
  },
})
