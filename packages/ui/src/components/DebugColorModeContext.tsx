import { createContext, useContext } from 'react'

export type DebugColorModeOverride = 'light' | 'dark' | null

export const DebugColorModeContext = createContext<DebugColorModeOverride>(null)

export const useDebugColorModeOverride = (): DebugColorModeOverride => {
  return useContext(DebugColorModeContext)
}
