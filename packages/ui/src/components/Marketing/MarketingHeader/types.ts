import type { JSX } from 'react'

import { MarketingSiteLinkKey } from 'i18n/constants/marketingSiteLinks'

export type NavItemData = {
  label: JSX.Element
  href?: string
  children?: NavItemData[]
  mobileOnly?: boolean
  id?: MarketingSiteLinkKey
}

export type UserButtonData = {
  login: NavItemData
  signup: NavItemData
  goToApp: NavItemData
}
