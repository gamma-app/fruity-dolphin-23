import {
  Extension,
  onLoadDocumentPayload,
  onStoreDocumentPayload,
} from '@hocuspocus/server'
import { encodeStateAsUpdate, applyUpdate } from 'yjs'

const API_HOST = process.env.API_HOST || 'http://localhost:4001'

export class Persistence implements Extension {
  async onLoadDocument({ document, documentName }: onLoadDocumentPayload) {
    try {
      const res = await fetch(`${API_HOST}/api/docs/${documentName}/ydoc`)

      if (!res.ok) return

      const { ydoc } = (await res.json()) as { ydoc: string | null }
      if (ydoc) {
        const update = Buffer.from(ydoc, 'base64')
        applyUpdate(document, new Uint8Array(update))
      }
    } catch (error) {
      console.error(`Failed to load document ${documentName}:`, error)
    }
  }

  async onStoreDocument({ document, documentName }: onStoreDocumentPayload) {
    try {
      const update = encodeStateAsUpdate(document)
      const ydoc = Buffer.from(update).toString('base64')

      await fetch(`${API_HOST}/api/docs/${documentName}/ydoc`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ydoc }),
      })
    } catch (error) {
      console.error(`Failed to store document ${documentName}:`, error)
    }
  }
}
