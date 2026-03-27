import { tabsAnatomy } from '@chakra-ui/anatomy'
import { createMultiStyleConfigHelpers } from '@chakra-ui/react'
import { mode } from '@chakra-ui/theme-tools'

const { definePartsStyle } = createMultiStyleConfigHelpers(tabsAnatomy.keys)

export const Tabs = {
  parts: ['tab', 'tablist'],
  variants: {
    'soft-rounded': definePartsStyle((props) => ({
      tablist: {
        gap: 2,
      },
      tab: {
        color: mode('blue.950', 'titanium.300')(props),
        borderRadius: 'lg',
        _hover: {
          bg: mode('blue.50', 'elevation.4')(props),
        },
        _selected: {
          color: mode('blue.950', 'titanium.300')(props),
          bg: mode('blue.100', 'elevation.5')(props),
          _hover: {
            bg: mode('blue.100', 'elevation.5')(props),
          },
        },
      },
    })),
    line: definePartsStyle((props) => ({
      tablist: {
        borderColor: mode('inherit', 'titanium.700')(props),
      },
      tab: {
        fontWeight: 'semibold',
        color: mode('blue.950', 'titanium.400')(props),
        _selected: {
          color: mode('blue.950', 'blue.300')(props),
          borderColor: mode('blue.700', 'currentColor')(props),
        },
        _active: {
          bg: mode('blue.100', 'elevation.4')(props),
        },
      },
    })),
  },
}
