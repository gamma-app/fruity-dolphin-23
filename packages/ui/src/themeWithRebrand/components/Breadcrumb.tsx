import { theme as baseTheme, defineStyle } from '@chakra-ui/react'
import { mode } from '@chakra-ui/theme-tools'

export const Breadcrumb = {
  parts: ['link', 'item', 'container', 'separator'],
  sizes: {
    sm: {
      container: baseTheme.components.Button.sizes?.sm,
    },
    xs: {
      container: baseTheme.components.Button.sizes?.xs,
    },
  },
  baseStyle: defineStyle((props) => ({
    item: {
      color: mode('titanium.600', 'titanium.300')(props),
    },
    separator: {
      color: 'titanium.300',
      mt: '0.2rem',
      mb: '0.125rem',
      fontSize: {
        base: baseTheme.components.Button.sizes?.xs.fontSize,
        sm: baseTheme.components.Button.sizes?.sm.fontSize,
      },
    },
  })),
}
