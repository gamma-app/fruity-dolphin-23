import type { Preview } from '@storybook/react-vite'

import React from 'react'
import { StorybookThemeProvider } from '../src/providers/StorybookThemeProvider'

const preview: Preview = {
  parameters: {
    backgrounds: {
      options: {
        light: { name: 'light', value: '#fff' },
        dark: { name: 'dark', value: '#000' },
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },

  initialGlobals: {
    backgrounds: { value: 'light' },
  },
  decorators: [
    (Story, context) => {
      return (
        <StorybookThemeProvider>
          <Story key={context.globals.locale} />
        </StorybookThemeProvider>
      )
    },
  ],
}

export default preview
