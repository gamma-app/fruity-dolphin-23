import { defineStyle } from '@chakra-ui/react'
import type { ComponentSingleStyleConfig } from '@chakra-ui/theme'
import { mode } from '@chakra-ui/theme-tools'

export const getSectionTitleBaseStyleConfig = defineStyle((props) => ({
  fontFamily: 'body',
  fontWeight: 600,
  textTransform: 'none',
  color: mode('titanium.900', 'titanium.50')(props),
  fontSize: 'sm',
  letterSpacing: 0,
}))

export const SectionTitle: ComponentSingleStyleConfig = {
  baseStyle: getSectionTitleBaseStyleConfig,
}
