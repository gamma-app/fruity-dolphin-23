import { defineStyle } from '@chakra-ui/react'
import type { ComponentMultiStyleConfig } from '@chakra-ui/theme'

import { getSectionTitleBaseStyleConfig } from './SectionTitle'

export const Table: ComponentMultiStyleConfig = {
  parts: ['th'],
  baseStyle: defineStyle((props) => ({
    th: {
      w: 4,
      ...getSectionTitleBaseStyleConfig(props),
    },
  })),
  variants: {
    simple: defineStyle((props) => ({
      th: {
        ...getSectionTitleBaseStyleConfig(props),
      },
    })),
  },
  sizes: {
    sm: defineStyle((props) => ({
      th: {
        fontSize: getSectionTitleBaseStyleConfig(props).fontSize,
      },
    })),
    md: defineStyle((props) => ({
      th: {
        fontSize: getSectionTitleBaseStyleConfig(props).fontSize,
      },
    })),
  },
}
