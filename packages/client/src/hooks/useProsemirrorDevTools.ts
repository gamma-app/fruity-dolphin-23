import { Editor } from '@tiptap/core'
import { useEffect } from 'react'

/**
 * Attaches ProseMirror DevTools to the editor view.
 * Always active in dev — no feature flag gating.
 *
 * NB: Can conflict with the React DevTools browser extension, producing
 * console warnings about unmounted React containers. Safe to ignore.
 */
export const useProsemirrorDevTools = (editor: Editor | null) => {
  useEffect(() => {
    if (!editor || typeof window === 'undefined') return

    let removeDevTools: (() => void) | undefined

    import('prosemirror-dev-toolkit')
      .then((module) => {
        module.applyDevTools(editor.view)
        removeDevTools = module.removeDevTools
      })
      .catch(() => {
        // swallow — PMDT can conflict with React DevTools
      })

    return () => {
      try {
        removeDevTools?.()
      } catch {
        // swallow
      }
    }
  }, [editor])
}
