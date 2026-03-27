import { inputAnatomy } from '@chakra-ui/anatomy'
import { createMultiStyleConfigHelpers, defineStyle } from '@chakra-ui/react'
import { mode } from '@chakra-ui/theme-tools'

const { definePartsStyle, defineMultiStyleConfig } =
  createMultiStyleConfigHelpers(inputAnatomy.keys)

export const baseInputStyles = defineStyle((props) => ({
  color: mode('titanium.900', 'titanium.50')(props),
  _placeholder: {
    color: mode('titanium.600', 'titanium.400')(props),
  },
  _focus: {
    borderColor: mode('deepocean.600', 'sky.700')(props),
  },
  _disabled: {
    opacity: 1,
    borderColor: mode('titanium.100', 'titanium.800')(props),
    color: mode('titanium.400', 'titanium.600')(props),
    _placeholder: {
      color: mode('titanium.400', 'titanium.600')(props),
    },
  },
}))

export const outlineInputStyles = defineStyle((props) => ({
  border: '1px solid',
  borderColor: mode('titanium.300', 'titanium.800')(props),
  bg: mode('white', 'elevation.2')(props),

  _hover: {
    bg: mode('white', 'elevation.4')(props),
    borderColor: mode('titanium.500', 'titanium.800')(props),
  },
  _focus: {
    bg: mode('white', 'elevation.4')(props),
  },
  _invalid: {
    outline: 'none',
    boxShadow: 'none',
    borderColor: 'red.700',
  },
  _disabled: {
    bg: mode('titanium.50', 'elevation.2')(props),

    _hover: {
      bg: mode('titanium.50', 'elevation.2')(props),
      borderColor: mode('titanium.100', 'titanium.800')(props),
    },
  },
}))

export const Input = defineMultiStyleConfig({
  baseStyle: definePartsStyle((props) => ({
    field: baseInputStyles(props),
  })),
  sizes: {
    // increase the border radius for xs and sm inputs
    xs: definePartsStyle({
      field: {
        borderRadius: 'md',
      },
    }),
    sm: definePartsStyle({
      field: {
        borderRadius: 'md',
      },
    }),
  },
  variants: {
    filled: definePartsStyle((props) => ({
      field: {
        border: '1px solid',
        bg: mode('titanium.50', 'elevation.2')(props),
        borderColor: mode('titanium.300', 'titanium.800')(props),
        _hover: {
          bg: mode('titanium.50', 'elevation.2')(props),
          borderColor: mode('titanium.400', 'titanium.800')(props),

          _disabled: {
            bg: mode('titanium.50', 'elevation.2')(props),
          },
        },
        _focus: {
          bg: mode('titanium.50', 'elevation.2')(props),
          borderColor: mode('white', 'elevation.4')(props),
        },
        _focusVisible: {
          // default chakra focus style
          boxShadow: '0 0 0 1px var(--chakra-colors-deepocean-500)',
        },
        _invalid: {
          outline: 'none',
          boxShadow: 'none',
          borderColor: mode('red.700', 'red.600')(props),
        },
      },
    })),
    outline: definePartsStyle((props) => ({
      field: outlineInputStyles(props),
    })),
    unstyled: {
      field: {
        border: 'none',
      },
    },
  },
  defaultProps: {
    variant: 'outline',
  },
})
