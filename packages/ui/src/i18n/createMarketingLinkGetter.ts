import {
  MARKETING_SITE_PATHS,
  MarketingSiteLinkConfig,
  MarketingSiteLinkKey,
  shouldLocalizeLink,
} from './constants/marketingSiteLinks'
import {
  DEFAULT_GAMMA_LOCALE,
  SupportedLocaleKey,
  MarketingSiteLocaleKey,
} from './constants/supportedLocales'

/**
 * Adds locale prefix to path if needed
 */
export const localizeLink = (
  pathInfo: MarketingSiteLinkConfig,
  locale: SupportedLocaleKey | MarketingSiteLocaleKey,
): string => {
  if (!shouldLocalizeLink(pathInfo, locale)) {
    return pathInfo.path
  }

  // Handle root path specially to avoid double slashes
  if (pathInfo.path === '/') {
    return `/${locale}`
  }

  return `/${locale}${pathInfo.path}`
}

/**
 * Returns a function that gets localized top-level marketing site links based on the provided locale
 */
export function createMarketingLinkGetter(
  locale: SupportedLocaleKey | MarketingSiteLocaleKey = DEFAULT_GAMMA_LOCALE,
): {
  getLink: (key: MarketingSiteLinkKey) => string
  links: Record<MarketingSiteLinkKey, string>
} {
  function getLink(key: MarketingSiteLinkKey): string {
    const pathInfo = MARKETING_SITE_PATHS[key]
    if (!pathInfo) {
      console.warn(`Link key "${key}" not found`)
      return ''
    }

    // Determine which site this link belongs to
    const isClientPath = pathInfo.site === 'client'
    const isMarketingPath = pathInfo.site === 'marketing'

    if (isClientPath) {
      return localizeLink(pathInfo, locale)
    }

    if (isMarketingPath) {
      return localizeLink(pathInfo, locale)
    }

    // Fallback (external paths)
    return pathInfo.path
  }

  // Pre-generate all links with the current locale
  const links = Object.keys(MARKETING_SITE_PATHS).reduce((acc, key) => {
    acc[key] = getLink(key as MarketingSiteLinkKey)
    return acc
  }, {} as Record<MarketingSiteLinkKey, string>)

  return {
    getLink,
    links,
  }
}
