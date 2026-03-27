import type { Meta, StoryObj } from '@storybook/react-vite'

import { MarketingHeader } from './MarketingHeader'

export default {}

const meta: Meta<typeof MarketingHeader> = {
  component: MarketingHeader,
}

type Story = StoryObj<typeof MarketingHeader>

export const MarketingHeaderStory: Story = {
  args: {},
  render: (args) => <MarketingHeader {...args} />,
}
