import { Text } from '@chakra-ui/react'

import { isWindows } from '../utils/deviceDetection'
export const ShortcutText = ({ shortcut }) => {
  return (
    <Text display="inline" as="span" ms={2} color="gray.400">
      {getShortcutTextForOS(shortcut)}
    </Text>
  )
}

export const getShortcutTextForOS = (shortcut: string) => {
  return shortcut
    .replaceAll('Mod+', isWindows ? 'Ctrl+' : '⌘+')
    .replaceAll('Alt+', isWindows ? 'Alt+' : 'Option+')
}
