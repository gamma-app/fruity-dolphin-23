import { Box } from '@chakra-ui/react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { FooterLinkGroup, FooterLinkGroupData } from './FooterLinkGroup'
import { MarketingFooter } from './MarketingFooter'

const PRODUCT_LINKS: FooterLinkGroupData = {
  category: 'Products',
  items: [
    { text: 'Pricing', url: '/pricing' },
    { text: 'Templates', url: '/templates' },
    { text: 'Inspiration', url: '/inspiration' },
  ],
}

const COMPANY_LINKS: FooterLinkGroupData = {
  category: 'Company',
  items: [
    { text: 'Careers', url: '/careers' },
    { text: 'Team', url: '/team' },
    { text: 'Help', url: '/help' },
    {
      text: 'Contact',
      onClick: () => {
        console.log('Contact')
      },
    },
  ],
}

const SOCIAL_LINKS: FooterLinkGroupData = {
  category: 'Social',
  items: [
    { text: 'LinkedIn', url: '/linkedin' },
    { text: 'Instagram', url: '/instagram' },
    { text: 'TikTok', url: '/tiktok' },
    { text: 'X', url: '/x' },
  ],
}

const PRIVACY_LINKS: FooterLinkGroupData = {
  category: 'Privacy',
  items: [
    { text: 'Privacy Policy', url: '/privacy-policy' },
    { text: 'Cookie Notice', url: '/cookie-notice' },
    { text: 'Cookie Preferences', url: '/cookie-preferences' },
    { text: 'Terms of Service', url: '/terms-of-service' },
  ],
}

const meta: Meta<typeof MarketingFooter> = {
  component: MarketingFooter,
}

export default meta
type Story = StoryObj<typeof MarketingFooter>

export const MarketingFooterStory: Story = {
  args: {},
  render: (args) => (
    <MarketingFooter languageSwitcher={<Box>Language Switcher</Box>}>
      <FooterLinkGroup linkGroup={PRODUCT_LINKS} />
      <FooterLinkGroup linkGroup={COMPANY_LINKS} />
      <FooterLinkGroup linkGroup={SOCIAL_LINKS} />
      <FooterLinkGroup linkGroup={PRIVACY_LINKS} />
    </MarketingFooter>
  ),
}
