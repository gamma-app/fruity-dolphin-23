import { useState, useEffect, useCallback } from 'react'
import { Editor } from '@tiptap/react'

export interface OutlineHeading {
  id: string
  text: string
  level: number
  pos: number
}

export const useDocOutline = (editor: Editor | null): OutlineHeading[] => {
  const [headings, setHeadings] = useState<OutlineHeading[]>([])

  const extractHeadings = useCallback(() => {
    if (!editor) return

    const result: OutlineHeading[] = []
    editor.state.doc.descendants((node, pos) => {
      if (node.type.name === 'heading') {
        result.push({
          id: `heading-${pos}`,
          text: node.textContent,
          level: node.attrs.level as number,
          pos,
        })
      }
    })
    setHeadings(result)
  }, [editor])

  useEffect(() => {
    if (!editor) return

    extractHeadings()

    editor.on('update', extractHeadings)
    return () => {
      editor.off('update', extractHeadings)
    }
  }, [editor, extractHeadings])

  return headings
}
