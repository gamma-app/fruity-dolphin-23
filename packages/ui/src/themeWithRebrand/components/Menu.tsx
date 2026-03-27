import { menuAnatomy } from '@chakra-ui/anatomy'
import { createMultiStyleConfigHelpers } from '@chakra-ui/react'
import { mode } from '@chakra-ui/theme-tools'

import { getSectionTitleBaseStyleConfig } from './SectionTitle'

const { definePartsStyle, defineMultiStyleConfig } =
  createMultiStyleConfigHelpers(menuAnatomy.keys)

export const Menu = defineMultiStyleConfig({
  baseStyle: definePartsStyle((props) => ({
    groupTitle: {
      ...getSectionTitleBaseStyleConfig(props),
      mt: 2,
      mx: 2,
      fontSize: 'sm',
    },
    divider: {
      borderColor: mode('titanium.100', 'titanium.700')(props),
      mx: -2, // offset px: 2 on list
    },
    list: {
      bg: mode('white', 'titanium.950')(props),
      px: 2,
      border: 'none',
      borderRadius: '2xl',
      color: mode('titanium.800', 'titanium.200')(props),
      boxShadow: '0px 8px 16px rgba(0, 0, 0, 0.15)',
      fontSize: 'sm',
    },
    command: {
      ps: 4,
    },
    item: {
      fontWeight: '500',
      borderRadius: 'md',
      fontSize: 'sm',
      px: 2,
      py: 1.5,
      borderWidth: '1px',
      borderColor: 'transparent',
      color: mode('titanium.800', 'titanium.200')(props),
      bg: 'transparent',

      // this is used to override default Link styles when MenuItem is used as={Link}
      '&[role="menuitem"]': {
        _hover: {
          textDecoration: 'none',
        },
      },

      _focus: {
        bg: mode('titanium.50', 'elevation.4')(props),
      },
      _focusVisible: {
        bg: mode('titanium.50', 'elevation.4')(props),
      },
      _disabled: {
        bg: mode('white', 'titanium.950')(props),
      },
    },
  })),
})
