import { ColorModeContext } from '@chakra-ui/react'
import React, { useContext, useMemo } from 'react'

import { useDebugColorModeOverride } from './DebugColorModeContext'

const noop = () => {}

type DarkModeProviderProps = {
  isDark: boolean
  children: React.ReactNode
}

/**
 * ChakraProvider already renders a default `ColorModeProvider` for the whole
 * application. We should use that one for application level color mode.
 * This Provider is being (over)used to override the color mode of specific
 * sections of the app. e.g. cards based on doc theme.
 */
export const DarkModeProvider = ({
  isDark,
  children,
}: DarkModeProviderProps) => {
  const parentContext = useContext(ColorModeContext)
  const debugOverride = useDebugColorModeOverride()
  const effectiveIsDark =
    debugOverride !== null ? debugOverride === 'dark' : isDark
  const colorMode = effectiveIsDark ? 'dark' : 'light'
  // Makes sure the object reference we pass as a prop doesn't change unless
  // `isDark` changes to prevent unnecessary rerenders of the observers.
  const value = useMemo(
    () =>
      ({
        colorMode,
        toggleColorMode: noop,
        setColorMode: noop,
      } as const),
    [colorMode],
  )

  if (colorMode === parentContext?.colorMode) {
    return <>{children}</>
  }

  return (
    <ColorModeContext.Provider value={value}>
      {children}
    </ColorModeContext.Provider>
  )
}
