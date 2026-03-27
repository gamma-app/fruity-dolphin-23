import { defineStyle, defineStyleConfig } from '@chakra-ui/react'
import { mode } from '@chakra-ui/theme-tools'

type AccessibleColor = {
  color?: string
}
/** Accessible color overrides for less accessible colors. */
const accessibleColorMap: Record<'ghost', Record<string, AccessibleColor>> = {
  ghost: {
    yellow: {
      color: 'yellow.950',
    },
    teal: {
      color: 'teal.950',
    },
    cyan: {
      color: 'cyan.950',
    },
    purple: {
      color: 'purple.950',
    },
  },
}

const ghostVariant = defineStyle((props) => {
  const { colorScheme: c } = props

  if (c === 'deepocean' || c === 'blue') {
    // Default button
    return {
      bg: 'transparent',
      color: mode('deepocean.950', 'gray.300')(props),
      _hover: {
        bg: mode('deepocean.50', 'elevation.4')(props),
        _disabled: {
          bg: 'transparent',
        },
      },
      _active: {
        bg: mode('deepocean.100', 'elevation.5')(props),
      },
      _disabled: {
        opacity: 1,
        color: mode('gray.400', 'gray.600')(props),
      },
    }
  }

  // Alpha color scheme: A neutral, semi-transparent ghost button that adapts to light/dark mode.
  // Uses blackAlpha in light mode and whiteAlpha in dark mode for subtle, non-intrusive styling.
  if (c === 'alpha') {
    return {
      bg: 'transparent',
      color: mode('blackAlpha.800', 'whiteAlpha.800')(props),
      _hover: {
        bg: mode('blackAlpha.50', 'whiteAlpha.100')(props),
        _disabled: {
          bg: 'transparent',
        },
      },
      _active: {
        bg: mode('blackAlpha.200', 'whiteAlpha.200')(props),
      },
      _disabled: {
        opacity: 1,
        color: mode('blackAlpha.400', 'whiteAlpha.400')(props),
      },
    }
  }

  const { color = `${c}.700` } = accessibleColorMap['ghost'][c] ?? {}

  return {
    bg: 'transparent',
    color: mode(color, `${c}.500`)(props),
    _hover: {
      bg: mode(`${c}.50`, `${c}.100`)(props),
      // Darker color for better text contrast
      color: mode(color, `${c}.800`)(props),
      _disabled: {
        bg: 'transparent',
        color: mode(`${c}.300`, 'gray.600')(props),
      },
    },
    _active: {
      bg: mode(`${c}.100`, `${c}.200`)(props),
      // Darker color for better text contrast
      color: mode(color, `${c}.800`)(props),
    },
    _disabled: {
      opacity: 1,
      color: mode(`${c}.300`, 'gray.600')(props),
    },
  }
})

const linkVariant = defineStyle((props) => {
  const { colorScheme } = props
  const c =
    colorScheme === 'deepocean' || colorScheme === 'blue'
      ? mode('deepocean', 'sky')(props)
      : colorScheme

  return {
    p: 0,
    h: 'auto',
    color: mode(`${c}.600`, `${c}.500`)(props),
    _hover: {
      color: mode(`${c}.700`, `${c}.400`)(props),
      _disabled: {
        color: mode(`${c}.600`, `${c}.500`)(props),
      },
    },
    _active: {
      color: mode(`${c}.800`, `${c}.300`)(props),
    },
    _disabled: {
      color: mode(`${c}.600`, `${c}.500`)(props),
    },
  }
})

export const Button = defineStyleConfig({
  baseStyle: defineStyle((props) => ({
    color: mode('deepocean.950', 'white')(props),
    fontFamily: 'body',
    fontWeight: 600,
    transitionProperty: 'common',
    transitionDuration: 'normal',
    borderRadius: '3xl',
    _hover: {
      textDecoration: 'none !important',
    },
  })),
  variants: {
    unstyled: {
      fontFamily: 'inherit',
      borderRadius: 'inherit',
      color: 'inherit',
      backgroundColor: 'inherit',
    },
    special: defineStyle((props) => ({
      bg: mode('gradient.brand.bg', 'sky.300')(props),
      color: mode('white', 'deepocean.950')(props),
      borderWidth: mode(undefined, 1)(props),
      borderStyle: mode(undefined, 'solid')(props),
      borderColor: mode(undefined, 'transparent')(props),
      transitionProperty: 'filter',
      _disabled: {
        opacity: 1,
        bg: 'deepocean.200',
        color: 'deepocean.50',
      },
      _hover: {
        filter: mode('brightness(1.1)', 'none')(props),
        bg: mode(undefined, 'sky.200')(props),
        _disabled: {
          bg: 'deepocean.200',
        },
      },
      _active: {
        bg: mode(undefined, 'sky.100')(props),
      },
    })),
    // plain is the default variant
    plain: defineStyle((props) => ({
      color: mode('deepocean.950', 'titanium.300')(props),
      borderWidth: 1,
      borderStyle: 'solid',
      borderColor: mode('deepocean.100', 'elevation.6')(props),
      bg: mode('white', 'elevation.2')(props),
      boxShadow: mode(
        '0 2px 4px var(--chakra-colors-whiteAlpha-600)',
        'none',
      )(props),
      _hover: {
        bg: mode('deepocean.50', 'elevation.4')(props),

        _disabled: {
          bg: mode('white', 'elevation.1')(props),
        },
      },
      _active: {
        bg: mode('deepocean.100', 'elevation.5')(props),
      },

      _disabled: {
        opacity: 1,
        bg: mode('white', 'elevation.1')(props),
        color: mode('titanium.400', 'titanium.500')(props),
        borderColor: mode('titanium.300', 'elevation.4')(props),
      },
    })),
    // used in button groups
    plainSelected: defineStyle((props) => ({
      ...Button?.variants?.plain(props),
      bg: mode('deepocean.100', 'elevation.5')(props),
      _hover: {
        bg: mode('deepocean.100', 'elevation.5')(props),
      },
    })),
    solid: defineStyle((props) => ({
      bg: mode('deepocean.800', 'sky.300')(props),
      color: mode('white', 'deepocean.950')(props),
      borderWidth: 1,
      borderStyle: 'solid',
      borderColor: 'transparent',
      _hover: {
        bg: mode('deepocean.900', 'sky.200')(props),

        _disabled: {
          opacity: 1,
          color: 'deepocean.50',
          bg: 'deepocean.200',
        },
      },
      _active: {
        bg: mode('deepocean.950', 'sky.100')(props),
      },
      _disabled: {
        opacity: 1,
        color: 'deepocean.50',
        bg: 'deepocean.200',
      },
    })),
    outline: defineStyle((props) => ({
      bg: 'transparent',
      borderWidth: 1,
      borderStyle: 'solid',
      // in light mode, outline buttons have same color for text and border
      borderColor: mode('deepocean.600', 'elevation.6')(props),
      color: mode('deepocean.600', 'titanium.300')(props),
      _hover: {
        bg: mode('deepocean.50', 'elevation.4')(props),
      },
      _active: {
        bg: mode('deepocean.100', 'elevation.5')(props),
      },
    })),
    link: linkVariant,
    ghost: ghostVariant,
    secondary: defineStyle((props) => ({
      color: mode('deepocean.950', 'titanium.300')(props),
      borderColor: 'transparent',
      bg: 'transparent',
      borderRadius: 'lg',

      _hover: {
        bg: mode('sky.100', 'elevation.4')(props),
      },
      _active: {
        bg: mode('sky.200', 'elevation.5')(props),
      },
    })),
    secondarySelected: defineStyle((props) => ({
      bg: mode('sky.200', 'elevation.5')(props),
      color: mode('deepocean.950', 'titanium.300')(props),
      borderRadius: 'lg',

      _hover: {
        bg: mode('sky.200', 'elevation.5')(props),

        _disabled: {
          bg: mode('sky.200', 'elevation.5')(props),
        },
      },
    })),
    hazardous: defineStyle((props) => ({
      ...Button?.variants?.plain(props),
      color: mode('red.700', 'white')(props),
      bg: mode('white', 'red.600')(props),
      boxShadow: mode('0 2px 4px rgba(254, 226, 226, 0.6)', 'none')(props),
      borderColor: mode('red.100', 'red.600')(props),
      _hover: {
        bg: mode('red.50', 'red.500')(props),
        borderColor: mode('red.100', 'red.500')(props),

        _disabled: {
          opacity: 1,
          bg: mode('white', 'red.300')(props),
          borderColor: mode('red.100', 'red.300')(props),
        },
      },
      _active: {
        bg: mode('red.100', 'red.400')(props),
        borderColor: mode('red.100', 'red.400')(props),
      },
      _disabled: {
        opacity: 1,
        color: mode('red.300', 'white')(props),
        bg: mode('white', 'red.300')(props),
        borderColor: mode('red.100', 'red.300')(props),
      },
    })),
    toolbar: defineStyle((props) => ({
      w: 'auto',
      minW: '0px',
      margin: '0px',
      px: '5px',
      borderRadius: '3px',
      mt: '4px',
      mb: '4px',
      h: '1.5rem',
      _hover: {
        bg: mode('sky.100', 'elevation.4')(props),
      },
      _active: {
        bg: mode('sky.200', 'elevation.5')(props),
      },
    })),
    activeToolbar: defineStyle((props) => ({
      ...Button?.variants?.toolbar(props),
      bg: mode('sky.200', 'elevation.5')(props),
      _hover: {
        bg: mode('sky.200', 'elevation.5')(props),
      },
    })),
  },
})
