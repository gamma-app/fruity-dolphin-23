import {
  ALL_SUPPORTED_LOCALE_KEYS,
  PUBLIC_MARKETING_SITE_LOCALES,
  SupportedLocaleKey,
} from './supportedLocales'

export type MarketingSiteLinkKey =
  | 'home'
  | 'pricing'
  | 'login'
  | 'signup'
  | 'terms'
  | 'privacy'
  | 'cookieNotice'
  | 'templates'
  | 'inspiration'
  | 'promptGuide'
  | 'acceptableUsePolicy'
  | 'legal'
  | 'dpa'
  | 'subprocessors'
  | 'thirdPartyTerms'
  | 'insights'
  | 'integrations'
  | 'explore'
  | 'productsPresentations'
  | 'productsWebsites'
  | 'productsSocialMedia'
  | 'productsDocuments'
  | 'productsAPI'
  | 'solutionsConsultants'
  | 'solutionsMarketing'
  | 'solutionsSales'
  | 'solutionsEducators'
  | 'team'
  | 'help'
  | 'changeLog'
  | 'careers'
  | 'about'
  | 'community'
  | 'gammaLab'
  | 'developerDocs'
  | 'brand'

export type MarketingSiteLinkConfig = {
  path: string
  localizedUrl: boolean
  site: 'client' | 'marketing' | 'external'
}

const DEFAULT_LOCALE = 'en'

export const MARKETING_SITE_PATHS: Record<
  MarketingSiteLinkKey,
  MarketingSiteLinkConfig
> = {
  // Paths available in client site (55 languages)
  // localizedUrl paths
  home: { path: '/', localizedUrl: true, site: 'client' },
  pricing: { path: '/pricing', localizedUrl: true, site: 'client' },

  // Non-localizedUrl paths
  login: { path: '/signin', localizedUrl: false, site: 'client' },
  signup: { path: '/signup', localizedUrl: false, site: 'client' },
  terms: { path: '/terms', localizedUrl: false, site: 'client' },
  privacy: { path: '/privacy', localizedUrl: false, site: 'client' },
  cookieNotice: { path: '/cookie-notice', localizedUrl: false, site: 'client' },
  templates: { path: '/templates', localizedUrl: false, site: 'client' },
  inspiration: { path: '/inspiration', localizedUrl: false, site: 'client' },
  acceptableUsePolicy: {
    path: '/acceptable-use-policy',
    localizedUrl: false,
    site: 'client',
  },
  legal: { path: '/legal', localizedUrl: false, site: 'client' },
  dpa: { path: '/dpa', localizedUrl: false, site: 'client' },
  subprocessors: {
    path: '/subprocessors',
    localizedUrl: false,
    site: 'client',
  },
  thirdPartyTerms: {
    path: '/third-party-terms',
    localizedUrl: false,
    site: 'client',
  },

  // Marketing site only paths (24 languages and counting)
  insights: { path: '/insights', localizedUrl: true, site: 'marketing' },
  integrations: {
    path: '/integrations',
    localizedUrl: true,
    site: 'marketing',
  },
  explore: { path: '/explore', localizedUrl: true, site: 'marketing' },
  productsPresentations: {
    path: '/products/presentations',
    localizedUrl: true,
    site: 'marketing',
  },
  productsWebsites: {
    path: '/products/websites',
    localizedUrl: true,
    site: 'marketing',
  },
  productsSocialMedia: {
    path: '/products/social-media',
    localizedUrl: true,
    site: 'marketing',
  },
  productsDocuments: {
    path: '/products/documents',
    localizedUrl: true,
    site: 'marketing',
  },
  productsAPI: {
    path: '/products/api',
    localizedUrl: true,
    site: 'marketing',
  },
  solutionsConsultants: {
    path: '/solutions/consultants',
    localizedUrl: true,
    site: 'marketing',
  },
  solutionsMarketing: {
    path: '/solutions/marketing',
    localizedUrl: true,
    site: 'marketing',
  },
  solutionsSales: {
    path: '/solutions/sales',
    localizedUrl: true,
    site: 'marketing',
  },
  solutionsEducators: {
    path: '/solutions/educators',
    localizedUrl: true,
    site: 'marketing',
  },
  about: {
    path: '/about',
    localizedUrl: true,
    site: 'marketing',
  },
  promptGuide: {
    path: '/prompts',
    localizedUrl: true,
    site: 'marketing',
  },
  // External links (never localized)
  gammaLab: {
    path: 'https://lab.gamma.app/',
    localizedUrl: false,
    site: 'external',
  },

  team: {
    path: 'https://team.gamma.app',
    localizedUrl: false,
    site: 'external',
  },
  help: {
    path: 'https://help.gamma.app',
    localizedUrl: false,
    site: 'external',
  },
  changeLog: {
    path: 'https://ideas.gamma.app/changelog',
    localizedUrl: false,
    site: 'external',
  },
  careers: {
    path: 'https://careers.gamma.app',
    localizedUrl: false,
    site: 'external',
  },
  community: {
    path: 'https://community.gamma.app',
    localizedUrl: false,
    site: 'external',
  },
  developerDocs: {
    path: 'https://developers.gamma.app/',
    localizedUrl: false,
    site: 'external',
  },
  brand: {
    path: 'https://brand.gamma.app',
    localizedUrl: false,
    site: 'external',
  },
}

/**
 * Determines if a path should be localized based on the site and locale
 */
export const shouldLocalizeLink = (
  pathInfo: {
    path: string
    localizedUrl: boolean
    site: 'client' | 'marketing' | 'external'
  },
  locale: string,
): boolean => {
  // Check if this path is explicitly marked as non-localizedUrl
  if (!pathInfo.localizedUrl) return false

  // Don't localize external URLs
  if (pathInfo.path.startsWith('http')) return false

  // Don't localize if using default locale
  if (locale === DEFAULT_LOCALE) return false

  // Check if locale is supported for this site
  if (pathInfo.site === 'marketing') {
    return (PUBLIC_MARKETING_SITE_LOCALES as readonly string[]).includes(locale)
  } else if (pathInfo.site === 'client') {
    return ALL_SUPPORTED_LOCALE_KEYS.includes(locale as SupportedLocaleKey)
  }

  // Locale isn't supported for this site. We won't localize this link.
  return false
}
