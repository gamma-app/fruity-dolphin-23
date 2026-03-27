import { useEffect, useRef, useState, useMemo } from 'react'
import { HocuspocusProvider } from '@hocuspocus/provider'
import * as Y from 'yjs'

export type ConnectionStatus = 'connecting' | 'connected' | 'disconnected'

interface UseHocuspocusOptions {
  docId: string
  enabled?: boolean
}

interface UseHocuspocusReturn {
  provider: HocuspocusProvider | null
  ydoc: Y.Doc
  status: ConnectionStatus
  isSynced: boolean
}

export const useHocuspocus = ({
  docId,
  enabled = true,
}: UseHocuspocusOptions): UseHocuspocusReturn => {
  const ydoc = useMemo(() => new Y.Doc(), [])
  const providerRef = useRef<HocuspocusProvider | null>(null)
  const [status, setStatus] = useState<ConnectionStatus>('connecting')
  const [isSynced, setIsSynced] = useState(false)

  useEffect(() => {
    if (!enabled || !docId) return

    const provider = new HocuspocusProvider({
      url: process.env.NEXT_PUBLIC_HOCUSPOCUS_URL || 'ws://localhost:4002',
      name: docId,
      document: ydoc,
      forceSyncInterval: 15000,
      onStatus({ status: s }) {
        setStatus(s as ConnectionStatus)
      },
      onSynced({ state }) {
        setIsSynced(state)
      },
      onDisconnect() {
        setStatus('disconnected')
        setIsSynced(false)
      },
    })

    providerRef.current = provider

    return () => {
      provider.destroy()
      providerRef.current = null
    }
  }, [docId, enabled, ydoc])

  return {
    provider: providerRef.current,
    ydoc,
    status,
    isSynced,
  }
}
