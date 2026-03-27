import type { Meta, StoryObj } from '@storybook/react-vite'

import { GammaLogoIconOnly } from './GammaLogoIconOnly'

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta: Meta<typeof GammaLogoIconOnly> = {
  title: 'Gamma Components/Logo Icon Only',
  component: GammaLogoIconOnly,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj<typeof GammaLogoIconOnly>

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const GammaLogoIconOnlyStory: Story = {
  args: {
    w: '100px',
  },
  render: (args) => <GammaLogoIconOnly {...args} />,
}
