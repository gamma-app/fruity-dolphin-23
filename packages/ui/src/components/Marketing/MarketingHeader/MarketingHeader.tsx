import { MarketingHeaderDesktop } from './Desktop'
import { MarketingHeaderMobile } from './Mobile'
import type { NavItemData, UserButtonData } from './types'

export const MarketingHeader = ({
  languageSwitcherComponent,
  isLoggedIn = false,
  rtlEnabled = false,
  homeUrl,
  navItems,
  userButtons,
}: {
  languageSwitcherComponent: React.ReactNode
  isLoggedIn?: boolean
  rtlEnabled?: boolean
  homeUrl: string
  navItems: NavItemData[]
  userButtons: UserButtonData
}) => {
  return (
    <>
      {/* MOBILE */}
      <MarketingHeaderMobile
        languageSwitcherComponent={languageSwitcherComponent}
        isLoggedIn={isLoggedIn}
        navItems={navItems}
        rtlEnabled={rtlEnabled}
        homeUrl={homeUrl}
        userButtons={userButtons}
      />
      {/* Desktop header */}
      <MarketingHeaderDesktop
        languageSwitcherComponent={languageSwitcherComponent}
        isLoggedIn={isLoggedIn}
        navItems={navItems.filter((l) => !l.mobileOnly)}
        rtlEnabled={rtlEnabled}
        homeUrl={homeUrl}
        userButtons={userButtons}
      />
    </>
  )
}
