import type { Meta, StoryObj } from '@storybook/react-vite'

import { GammaLogo } from './GammaLogo'

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta: Meta<typeof GammaLogo> = {
  title: 'Gamma Components/Logo',
  component: GammaLogo,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj<typeof GammaLogo>

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const GammaLogoStory: Story = {
  args: {
    colorMode: 'light',
    w: '100px',
  },
  render: (args) => <GammaLogo {...args} />,
}
