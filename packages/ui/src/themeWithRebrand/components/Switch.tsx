import { switchAnatomy } from '@chakra-ui/anatomy'
import { createMultiStyleConfigHelpers, defineStyle } from '@chakra-ui/react'
import { mode } from '@chakra-ui/theme-tools'

const { definePartsStyle, defineMultiStyleConfig } =
  createMultiStyleConfigHelpers(switchAnatomy.keys)

const baseStyleTrack = defineStyle((props) => {
  const { colorScheme } = props
  const c =
    colorScheme === 'deepocean'
      ? mode('deepocean', 'sky')(props)
      : props.colorScheme

  return {
    bg: mode('gray.300', 'whiteAlpha.400')(props),
    _checked: {
      bg: `${c}.500`,
    },
  }
})

const baseStyleThumb = defineStyle((props) => {
  return {
    bg: mode('white', 'titanium.50')(props),
  }
})

export const Switch = defineMultiStyleConfig({
  baseStyle: definePartsStyle((props) => ({
    track: baseStyleTrack(props),
    thumb: baseStyleThumb(props),
  })),
})
