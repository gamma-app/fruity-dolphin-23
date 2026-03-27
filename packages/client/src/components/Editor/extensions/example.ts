import { Extension } from '@tiptap/react'

/**
 * Example custom extension template.
 * Use this as a starting point for adding new TipTap extensions.
 *
 * Usage in extensions/index.ts:
 *   import { ExampleExtension } from './example'
 *   // Add to extensions array: ExampleExtension.configure({ ... })
 */
export const ExampleExtension = Extension.create({
  name: 'example',

  addOptions() {
    return {
      enabled: true,
    }
  },

  // addKeyboardShortcuts() {
  //   return {
  //     'Mod-Shift-x': () => {
  //       // custom shortcut logic
  //       return true
  //     },
  //   }
  // },
})
