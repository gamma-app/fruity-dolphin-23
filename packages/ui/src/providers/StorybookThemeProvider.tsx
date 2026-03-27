import { ChakraProvider, ThemeProvider } from '@chakra-ui/react'
import React from 'react'

import { themeWithRebrand } from '../themeWithRebrand/themeWithRebrand'

export const StorybookThemeProvider = ({
  children,
}: {
  children: React.ReactNode
}) => {
  return (
    <ChakraProvider resetCSS={true}>
      <ThemeProvider theme={themeWithRebrand}>{children}</ThemeProvider>
    </ChakraProvider>
  )
}
