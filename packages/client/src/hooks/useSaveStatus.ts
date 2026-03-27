import { useMemo } from 'react'
import { ConnectionStatus } from './useHocuspocus'

export type SaveStatus = 'saved' | 'saving' | 'offline'

interface SaveStatusInfo {
  status: SaveStatus
  label: string
  color: string
}

export const useSaveStatus = (
  connectionStatus: ConnectionStatus,
  isSynced: boolean
): SaveStatusInfo => {
  return useMemo(() => {
    if (connectionStatus === 'disconnected') {
      return { status: 'offline' as const, label: 'Offline', color: 'red.400' }
    }
    if (!isSynced || connectionStatus === 'connecting') {
      return { status: 'saving' as const, label: 'Saving...', color: 'orange.400' }
    }
    return { status: 'saved' as const, label: 'Saved', color: 'green.400' }
  }, [connectionStatus, isSynced])
}
